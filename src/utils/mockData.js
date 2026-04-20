/**
 * ═══════════════════════════════════════════════════════════
 *  MindCare — Mock Data
 *
 *  كل الـ fake data في مكان واحد.
 *  لما الباك اند يبعت الـ API، هتشيل الاستدعاء من هنا
 *  وتحط مكانه الـ API call من backendAPI.js
 *
 *  طريقة الاستخدام في أي page:
 *    import { MOCK } from '@utils/mockData'
 *    const data = MOCK.patient.dashboard
 * ═══════════════════════════════════════════════════════════
 */

export const MOCK = {

  // ── Patient ────────────────────────────────────────────
  patient: {
    dashboard: {
      sessionCount:  12,
      moodScore:     7.4,
      moodTrend:     '+0.8 this week',
      planProgress:  68,
      aiChats:       24,
      upcomingSessions: [
        { month:'Apr', day:'14', doctor:'Dr. Sarah Ahmed', spec:'Psychologist · Video', time:'3:00 PM', hi:true  },
        { month:'Apr', day:'18', doctor:'Dr. Omar Hassan',  spec:'CBT · Video',         time:'11:00 AM', hi:false },
      ],
      weekMood: [
        { day:'M', emoji:'😊', cls:'gr' },
        { day:'T', emoji:'😌', cls:'gd' },
        { day:'W', emoji:'😐', cls:'nt' },
        { day:'T', emoji:'😊', cls:'gr' },
        { day:'F', emoji:'😔', cls:'bd' },
        { day:'S', emoji:'😊', cls:'gr on' },
        { day:'S', emoji:'',   cls:'' },
      ],
    },

    appointments: [
      { id:'a1', month:'Apr', day:'14', doctor:'Dr. Sarah Ahmed', spec:'Clinical Psychologist · Video Call', time:'3:00 PM',  hi:true  },
      { id:'a2', month:'Apr', day:'18', doctor:'Dr. Omar Hassan',  spec:'CBT Therapist · Video Call',         time:'11:00 AM', hi:false },
      { id:'a3', month:'Apr', day:'25', doctor:'Dr. Sarah Ahmed', spec:'Clinical Psychologist · In-Person',   time:'4:00 PM',  hi:false },
    ],

    moodHistory: [4,6,5,7,8,6,7,9,7,8,6,5,7,8,7,6,8,9,7,8,6,7,8,9,8,7,6,8,7,8],

    treatmentTasks: [
      { id:'t1', title:'Morning mindfulness (10 min)', sub:'Daily · 7:00 AM',    done:true  },
      { id:'t2', title:'CBT journaling exercise',      sub:'3x per week',         done:false },
      { id:'t3', title:'Breathing exercises',          sub:'2x daily',            done:true  },
      { id:'t4', title:'Evening reflection',           sub:'Daily · 9:00 PM',    done:false },
      { id:'t5', title:'Physical activity',            sub:'5x per week',         done:false },
    ],

    qaQuestions: [
      { id:'q1', q:'How long does CBT therapy usually take?',      a:'CBT typically runs 12–20 sessions over 3–5 months, though this varies based on individual needs.',              votes:24 },
      { id:'q2', q:'Can anxiety be managed without medication?',   a:'Yes! Many people manage anxiety effectively through therapy, lifestyle changes, and coping strategies.',        votes:31 },
      { id:'q3', q:'What is the difference between stress and anxiety?', a:'Stress is usually triggered by external factors and resolves when they do. Anxiety persists and can occur without a clear cause.', votes:18 },
    ],

    profile: {
      name:        'Sarah Al-Rashid',
      email:       'sarah@email.com',
      phone:       '+20 100 000 0000',
      dateOfBirth: '1995-06-15',
      joinedDate:  'March 2024',
    },

    // Doctor contacts for messages
    doctorContacts: [
      { id:'dr1', name:'Dr. Sarah Ahmed', emoji:'👩‍⚕️', sub:'Clinical Psychologist', last:'See you Thursday!',        doctorId:'REPLACE_WITH_REAL_DOCTOR_ID_1', unread:2 },
      { id:'dr2', name:'Dr. Omar Hassan', emoji:'👨‍⚕️', sub:'CBT Therapist',         last:'How did the exercise go?', doctorId:'REPLACE_WITH_REAL_DOCTOR_ID_2', unread:0 },
    ],
  },

  // ── Doctor ─────────────────────────────────────────────
  doctor: {
    dashboard: {
      totalPatients:    32,
      todaySessions:    5,
      completedToday:   2,
      avgRating:        4.9,
      unreadMessages:   12,
      todaySchedule: [
        { time:'9:00',  period:'AM', name:'Nour Al-Rashid', spec:'Anxiety · Video',    status:'done' },
        { time:'11:00', period:'AM', name:'Youssef M.',      spec:'Depression · Video', status:'now'  },
        { time:'2:00',  period:'PM', name:'Amira K.',        spec:'CBT · In-Person',    status:''     },
        { time:'4:00',  period:'PM', name:'Karim H.',        spec:'Trauma · Video',     status:''     },
      ],
      urgentPatients: [
        { dot:'🟠', name:'Nour Al-Rashid', note:'Reported high anxiety', st:'at' },
        { dot:'🔵', name:'Youssef M.',     note:'Missed 2 sessions',    st:'pr' },
      ],
    },

    schedule: [
      { time:'9:00',  period:'AM', name:'Nour Al-Rashid', spec:'Anxiety · Video',    status:'done' },
      { time:'11:00', period:'AM', name:'Youssef M.',      spec:'Depression · Video', status:'now'  },
      { time:'2:00',  period:'PM', name:'Amira K.',        spec:'CBT · In-Person',    status:''     },
      { time:'4:00',  period:'PM', name:'Karim H.',        spec:'Trauma · Video',     status:''     },
      { time:'7:00',  period:'PM', name:'Layla N.',        spec:'Anxiety · Voice',    status:''     },
    ],

    patients: [
      { id:'p1', emoji:'😊', name:'Nour Al-Rashid',  info:'Anxiety · 8 sessions',    st:'st-ok', stl:'Stable',    patientId:'REPLACE_WITH_REAL_PATIENT_ID_1' },
      { id:'p2', emoji:'😔', name:'Youssef Mahmoud', info:'Depression · 12 sessions', st:'st-at', stl:'Attention', patientId:'REPLACE_WITH_REAL_PATIENT_ID_2' },
      { id:'p3', emoji:'😌', name:'Amira Khalid',    info:'CBT · 5 sessions',         st:'st-pr', stl:'Progress',  patientId:'REPLACE_WITH_REAL_PATIENT_ID_3' },
      { id:'p4', emoji:'🙂', name:'Karim Hassan',    info:'Trauma · 3 sessions',      st:'st-ok', stl:'Stable',    patientId:'REPLACE_WITH_REAL_PATIENT_ID_4' },
      { id:'p5', emoji:'😟', name:'Layla Nasser',    info:'Anxiety · 1 session',      st:'st-pr', stl:'New',       patientId:'REPLACE_WITH_REAL_PATIENT_ID_5' },
    ],

    qaQuestions: [
      { id:1, q:"I feel like therapy isn't working. Should I switch doctors?", patient:'Nour A.'   },
      { id:2, q:'How does CBT help with intrusive thoughts?',                  patient:'Youssef M.' },
      { id:3, q:'What is the difference between anxiety and panic disorder?',  patient:'Anonymous'  },
    ],

    profile: {
      name:           'Dr. Sarah Ahmed',
      email:          'sarah.ahmed@mindcare.com',
      specialization: 'Clinical Psychology',
      licenseNumber:  '12345-EGY',
      rating:         4.9,
      reviews:        284,
    },
  },

  // ── Doctors list (for booking & landing page) ──────────
  doctors: [
    { id:'dr1', emoji:'👩‍⚕️', name:'Dr. Sarah Ahmed',  spec:'Clinical Psychologist', rating:'4.9', reviews:284, stars:'★★★★★', tags:['Anxiety','Trauma','CBT'],       grad:'#b7dfbb,#4a7c59' },
    { id:'dr2', emoji:'👨‍⚕️', name:'Dr. Omar Hassan',   spec:'CBT Therapist',         rating:'4.8', reviews:193, stars:'★★★★★', tags:['Depression','OCD','CBT'],       grad:'#aacfe0,#5b9ab8' },
    { id:'dr3', emoji:'👩‍⚕️', name:'Dr. Layla Nour',    spec:'Psychiatrist',          rating:'4.7', reviews:156, stars:'★★★★☆', tags:['PTSD','Grief','Medication'],    grad:'#e8b5a7,#c4634a' },
    { id:'dr4', emoji:'👨‍⚕️', name:'Dr. Karim Youssef', spec:'Anxiety & Depression',  rating:'5.0', reviews:211, stars:'★★★★★', tags:['Panic','Burnout','ACT'],        grad:'#e8d2a0,#c9973a' },
  ],
}

// ── Stories / Testimonials ─────────────────────────────────
MOCK.stories = [
  { id:'s1', name:'Nour Al-Rashid',    avatar:'😊', role:'Patient · Anxiety',       rating:5, text:'I found a therapist who truly understood me. Three months later, I finally feel like myself again. MindCare changed everything.',   date:'March 2025'    },
  { id:'s2', name:'Dr. Amira Khaled', avatar:'👩‍⚕️', role:'Psychiatrist · Cairo',     rating:5, text:'As a doctor, MindCare is seamless. I can focus entirely on my patients without being buried in administrative work.',              date:'February 2025' },
  { id:'s3', name:'Youssef M.',        avatar:'🌱', role:'Patient · Depression',    rating:5, text:'The AI companion helped me through some really dark nights. Knowing support is always available — that means the world to me.',      date:'January 2025'  },
  { id:'s4', name:'Layla Hassan',      avatar:'💙', role:'Patient · PTSD',          rating:4, text:"I was hesitant at first, but the team was incredible. I've made tremendous progress and I recommend MindCare to everyone I meet.", date:'April 2025'    },
]
