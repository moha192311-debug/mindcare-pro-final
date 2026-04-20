/**
 * ═══════════════════════════════════════════════════════════
 *  MindCare — Socket.IO Service
 *
 *  مطابق 100% لكود الباك اند (socket.ts + chat.service.ts + chat.event.ts)
 *
 *  الأحداث الصادرة (emit to backend):
 *    join-chat       → { targetUserId, senderType }
 *    send-message    → { messageText, targetUserId, senderType }
 *    get-history     → { targetUserId, senderType }
 *    mark-as-read    → { conversationId }
 *    start-typing    → { conversationId }
 *    stop-typing     → { conversationId }
 *
 *  الأحداث الواردة (listen from backend):
 *    receiveMessage  → message object
 *    messageHistory  → array of messages
 *    user-online     → { userId }
 *    user-offline    → { userId }
 *    user-disconnected → { userId, socketId }
 *    user-typing     → { userId, typing: boolean }
 *    error           → { message }
 *
 *  الاستخدام:
 *    import { socketService } from '@services/socketService'
 *    socketService.connect(token)
 *    socketService.joinChat(targetUserId, senderType)
 *    socketService.sendMessage(messageText, targetUserId, senderType)
 *    socketService.onReceiveMessage(callback)
 * ═══════════════════════════════════════════════════════════
 */

import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// senderType enum — يطابق الباك اند
export const SenderType = {
  PATIENT: 'PATIENT',
  DOCTOR:  'DOCTOR',
}

class SocketService {
  constructor() {
    this.socket     = null
    this.listeners  = new Map()  // event → [callbacks]
  }

  // ── Connect & Authenticate ──────────────────────────────
  /**
   * يتصل بالسيرفر ويبعت الـ JWT في الـ handshake
   * الباك اند بيقرأه من: socket.handshake.auth.authorization
   */
  connect(token) {
    if (this.socket?.connected) return

    this.socket = io(SOCKET_URL, {
      auth: {
        authorization: token,  // Backend reads: socket.handshake.auth.authorization
      },
      reconnection:        true,
      reconnectionDelay:   1000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
    })

    this._registerGlobalEvents()
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  get isConnected() {
    return this.socket?.connected ?? false
  }

  // ── Global Events ────────────────────────────────────────
  _registerGlobalEvents() {
    this.socket.on('connect', () => {
      this._emit('connect', null)
    })

    this.socket.on('disconnect', (reason) => {
      this._emit('disconnect', reason)
    })

    this.socket.on('connect_error', (err) => {
      console.error('[Socket] Auth/connection error:', err.message)
      this._emit('connect_error', err)
    })

    // ── Backend events ──────────────────────────────────
    // chat.service.ts: getIo()?.to(room).emit('receiveMessage', message)
    this.socket.on('receiveMessage', (message) => {
      this._emit('receiveMessage', message)
    })

    // chat.service.ts: socket.emit('messageHistory', messages)
    this.socket.on('messageHistory', (messages) => {
      this._emit('messageHistory', messages)
    })

    // chat.event.ts: socket.broadcast.emit("user-online", { userId })
    this.socket.on('user-online', (data) => {
      this._emit('user-online', data)
    })

    // chat.event.ts: socket.broadcast.emit("user-offline", { userId })
    this.socket.on('user-offline', (data) => {
      this._emit('user-offline', data)
    })

    // socket.ts: socket.broadcast.emit('user-disconnected', { userId, socketId })
    this.socket.on('user-disconnected', (data) => {
      this._emit('user-disconnected', data)
    })

    // chat.event.ts: socket.to(conversationId).emit("user-typing", { userId, typing })
    this.socket.on('user-typing', (data) => {
      this._emit('user-typing', data)
    })

    // chat.event.ts: socket.emit("error", { message })
    this.socket.on('error', (data) => {
      console.error('[Socket] Server error:', data.message)
      this._emit('error', data)
    })
  }

  // ── Emit to Backend ──────────────────────────────────────

  /**
   * chat.event.ts: socket.on('join-chat', ...)
   * chat.service.ts: joinChat(socket, targetUserId, senderType)
   */
  joinChat(targetUserId, senderType) {
    this._send('join-chat', { targetUserId, senderType })
  }

  /**
   * chat.event.ts: socket.on('send-message', ...)
   * chat.service.ts: sendMessage(socket, { messageText, targetUserId, senderType })
   */
  sendMessage(messageText, targetUserId, senderType) {
    this._send('send-message', { messageText, targetUserId, senderType })
  }

  /**
   * chat.event.ts: socket.on('get-history', ...)
   * chat.service.ts: getHistoryMessages(socket, targetUserId, senderType)
   */
  getHistory(targetUserId, senderType) {
    this._send('get-history', { targetUserId, senderType })
  }

  /**
   * chat.event.ts: socket.on('mark-as-read', ...)
   * chat.service.ts: markMessagesAsRead(socket, conversationId)
   */
  markAsRead(conversationId) {
    this._send('mark-as-read', { conversationId })
  }

  /**
   * chat.event.ts: socket.on('start-typing', { conversationId })
   * → يبعت للثاني: socket.to(conversationId).emit("user-typing", { userId, typing: true })
   */
  startTyping(conversationId) {
    this._send('start-typing', { conversationId })
  }

  /**
   * chat.event.ts: socket.on('stop-typing', { conversationId })
   * → يبعت للثاني: socket.to(conversationId).emit("user-typing", { userId, typing: false })
   */
  stopTyping(conversationId) {
    this._send('stop-typing', { conversationId })
  }

  // ── Subscribe/Unsubscribe ────────────────────────────────
  on(event, callback) {
    if (!this.listeners.has(event)) this.listeners.set(event, [])
    this.listeners.get(event).push(callback)

    // Return unsubscribe function
    return () => this.off(event, callback)
  }

  off(event, callback) {
    if (!this.listeners.has(event)) return
    const filtered = this.listeners.get(event).filter((cb) => cb !== callback)
    this.listeners.set(event, filtered)
  }

  // Convenience wrappers
  onReceiveMessage(cb)    { return this.on('receiveMessage', cb) }
  onMessageHistory(cb)    { return this.on('messageHistory', cb) }
  onUserOnline(cb)        { return this.on('user-online', cb) }
  onUserOffline(cb)       { return this.on('user-offline', cb) }
  onUserTyping(cb)        { return this.on('user-typing', cb) }
  onError(cb)             { return this.on('error', cb) }
  onConnect(cb)           { return this.on('connect', cb) }
  onDisconnect(cb)        { return this.on('disconnect', cb) }

  // ── Private helpers ──────────────────────────────────────
  _send(event, data) {
    if (!this.socket?.connected) {
      console.warn(`[Socket] Cannot emit "${event}" — not connected`)
      return
    }
    this.socket.emit(event, data)
  }

  _emit(event, data) {
    const callbacks = this.listeners.get(event) || []
    callbacks.forEach((cb) => cb(data))
  }
}

// Singleton — used across the entire app
export const socketService = new SocketService()
