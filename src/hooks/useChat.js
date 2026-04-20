/**
 * useChat — Custom hook for real-time chat via Socket.IO
 *
 * يتعامل مع:
 *   - الاتصال بالـ socket عند mount والقطع عند unmount
 *   - join-chat + get-history لما المستخدم يفتح محادثة
 *   - send-message
 *   - receiveMessage (real-time incoming)
 *   - messageHistory (history load)
 *   - user-typing indicator
 *   - mark-as-read لما تفتح المحادثة
 *   - user-online / user-offline status
 *
 * الاستخدام:
 *   const {
 *     messages, input, setInput, loading, connected,
 *     onlineUsers, typingUsers, send, openConversation
 *   } = useChat({ currentUserId, senderType, token })
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { socketService, SenderType } from '@services/socketService'

export function useChat({ currentUserId, senderType, token }) {
  const [messages, setMessages]     = useState([])       // current conversation messages
  const [input, setInput]           = useState('')
  const [loading, setLoading]       = useState(false)
  const [connected, setConnected]   = useState(false)
  const [onlineUsers, setOnlineUsers] = useState(new Set())
  const [typingUsers, setTypingUsers] = useState({})     // { userId: boolean }
  const [conversationId, setConversationId] = useState(null)
  const [activeTargetId, setActiveTargetId] = useState(null)

  const typingTimeout = useRef(null)

  // ── Connect when hook mounts ───────────────────────────
  useEffect(() => {
    if (!token) return

    socketService.connect(token)

    const unsubConnect    = socketService.onConnect(() => setConnected(true))
    const unsubDisconnect = socketService.onDisconnect(() => setConnected(false))

    // receiveMessage — رسالة جديدة واردة
    const unsubReceive = socketService.onReceiveMessage((msg) => {
      setMessages((prev) => {
        // تجنب التكرار
        if (prev.find((m) => m._id === msg._id)) return prev
        return [...prev, msg]
      })
    })

    // messageHistory — سجل الرسائل
    const unsubHistory = socketService.onMessageHistory((history) => {
      setMessages(history)
      setLoading(false)
    })

    // user-online / user-offline
    const unsubOnline  = socketService.onUserOnline(({ userId }) => {
      setOnlineUsers((prev) => new Set([...prev, userId]))
    })
    const unsubOffline = socketService.onUserOffline(({ userId }) => {
      setOnlineUsers((prev) => { const s = new Set(prev); s.delete(userId); return s })
    })
    const unsubDisconn = socketService.on('user-disconnected', ({ userId }) => {
      setOnlineUsers((prev) => { const s = new Set(prev); s.delete(userId); return s })
    })

    // user-typing
    const unsubTyping = socketService.onUserTyping(({ userId, typing }) => {
      setTypingUsers((prev) => ({ ...prev, [userId]: typing }))
    })

    // error
    const unsubError = socketService.onError((data) => {
      console.error('[Chat] Socket error:', data.message)
    })

    return () => {
      unsubConnect(); unsubDisconnect(); unsubReceive()
      unsubHistory(); unsubOnline(); unsubOffline()
      unsubDisconn(); unsubTyping(); unsubError()
    }
  }, [token])

  // ── Open a conversation with a user ────────────────────
  const openConversation = useCallback((targetUserId) => {
    if (!targetUserId) return
    setActiveTargetId(targetUserId)
    setMessages([])
    setLoading(true)

    // 1. Join the conversation room
    socketService.joinChat(targetUserId, senderType)

    // 2. Request message history
    socketService.getHistory(targetUserId, senderType)
  }, [senderType])

  // ── Send a message ──────────────────────────────────────
  const send = useCallback((messageText, targetUserId) => {
    const text   = (messageText || input).trim()
    const target = targetUserId || activeTargetId
    if (!text || !target) return

    // Stop typing indicator
    if (conversationId) socketService.stopTyping(conversationId)

    socketService.sendMessage(text, target, senderType)
    setInput('')
  }, [input, activeTargetId, senderType, conversationId])

  // ── Typing indicator ────────────────────────────────────
  const handleTyping = useCallback((convId) => {
    if (!convId) return
    socketService.startTyping(convId)

    // Auto stop after 2s of inactivity
    clearTimeout(typingTimeout.current)
    typingTimeout.current = setTimeout(() => {
      socketService.stopTyping(convId)
    }, 2000)
  }, [])

  // ── Mark messages as read ───────────────────────────────
  const markRead = useCallback((convId) => {
    if (convId) socketService.markAsRead(convId)
  }, [])

  // ── Is a user online? ───────────────────────────────────
  const isOnline = useCallback((userId) => onlineUsers.has(userId), [onlineUsers])

  // ── Is a user typing? ───────────────────────────────────
  const isTyping = useCallback((userId) => !!typingUsers[userId], [typingUsers])

  return {
    messages,
    input,
    setInput,
    loading,
    connected,
    onlineUsers,
    send,
    openConversation,
    handleTyping,
    markRead,
    isOnline,
    isTyping,
  }
}
