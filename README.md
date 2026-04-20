# 🧠 MindCare — React Frontend v2.0

A **production-ready** React + Vite frontend for the MindCare mental health platform. Fully structured, validated, and ready to connect to any REST backend.

---

## 📁 Project Structure

```
mindcare/
├── index.html
├── vite.config.js            ← path aliases + backend proxy
├── package.json              ← all dependencies
├── .env.example              ← copy to .env
├── .gitignore
└── src/
    ├── main.jsx              ← entry point (BrowserRouter + providers)
    ├── App.jsx               ← React Router routes
    │
    ├── context/
    │   ├── AuthContext.jsx   ← JWT auth state (user, login, logout)
    │   └── AppContext.jsx    ← UI state (toasts, modals)
    │
    ├── services/
    │   ├── backendAPI.js     ← 🔑 ALL backend REST calls (axios)
    │   └── aiService.js      ← Anthropic AI calls
    │
    ├── hooks/
    │   ├── useApi.js         ← generic async API hook (loading/error/data)
    │   ├── useAuth.js        ← re-export of useAuth
    │   └── useLocalStorage.js
    │
    ├── utils/
    │   ├── validation.js     ← Zod schemas for all forms
    │   └── helpers.js        ← formatDate, timeAgo, MOOD_MAP, etc.
    │
    ├── components/
    │   ├── shared/
    │   │   ├── ProtectedRoute.jsx  ← role-based route guard
    │   │   ├── Modal.jsx           ← register/login/book (validated)
    │   │   ├── Toast.jsx           ← success/error/info notifications
    │   │   ├── LoadingSpinner.jsx
    │   │   └── ErrorBoundary.jsx
    │   └── patient/
    │       └── PatientMessages.jsx ← AI + doctor chat
    │
    ├── pages/
    │   ├── LandingPage.jsx         ← public marketing page
    │   ├── auth/
    │   │   ├── LoginPage.jsx       ← /login
    │   │   └── RegisterPage.jsx    ← /register
    │   ├── patient/
    │   │   └── PatientDashboard.jsx ← /patient/*
    │   └── doctor/
    │       └── DoctorDashboard.jsx  ← /doctor/*
    │
    └── styles/
        └── global.css              ← design system + all CSS
```

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:8000   # your backend URL
VITE_ANTHROPIC_API_KEY=sk-ant-xxxxx       # dev only (use proxy in prod)
```

### 3. Run dev server
```bash
npm run dev
```
Open http://localhost:5173

---

## 🔗 Connecting to Your Backend

### Authentication Flow
The frontend expects your backend to return this shape from `/auth/login` and `/auth/register`:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "abc123",
    "name": "Sarah Al-Rashid",
    "email": "sarah@example.com",
    "role": "patient"
  }
}
```

The token is stored in `localStorage` as `mc_token` and automatically attached as `Authorization: Bearer <token>` on every request via the axios interceptor.

### All API Endpoints
All backend calls are defined in **`src/services/backendAPI.js`**. Each function has a JSDoc comment explaining:
- The HTTP method and path
- The request body shape
- The expected response shape

To connect a real endpoint, just **uncomment** the API call in the relevant page component. Example in `PatientDashboard.jsx`:
```js
// Before (mock/simulated):
await new Promise(r => setTimeout(r, 700))

// After (real backend):
await patientAPI.bookAppointment(data)
```

### Backend Proxy (Vite)
In development, API calls to `/api/*` are proxied to your backend via `vite.config.js`:
```js
proxy: {
  '/api': {
    target: 'http://localhost:8000',  // ← change to your backend
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
},
```

---

## 🔐 Authentication & Routing

| Route        | Access          | Redirects to             |
|--------------|-----------------|--------------------------|
| `/`          | Public          | —                        |
| `/login`     | Public only     | `/patient` or `/doctor`  |
| `/register`  | Public only     | `/patient` or `/doctor`  |
| `/patient/*` | Patients only   | `/login` if not authed   |
| `/doctor/*`  | Doctors only    | `/login` if not authed   |

**ProtectedRoute** checks:
1. Is the user authenticated? → If not, redirect to `/login` (saving the intended URL)
2. Does the user have the correct role? → If not, redirect to their own dashboard

---

## ✅ Form Validation

All forms use **react-hook-form** + **Zod** schemas defined in `src/utils/validation.js`.

| Form               | Schema                  | Rules                                    |
|--------------------|-------------------------|------------------------------------------|
| Patient Register   | `registerPatientSchema` | Name, email, password (8+ chars, 1 upper, 1 num), confirm |
| Doctor Register    | `registerDoctorSchema`  | + specialization, license number         |
| Login              | `loginSchema`           | Email, password (6+ chars)               |
| Book Session       | `bookingSchema`         | Doctor, type, date, time                 |
| Mood Log           | `moodSchema`            | Score 1-5, optional note                 |
| Q&A Question       | `questionSchema`        | 10-500 chars                             |
| Session Note       | `sessionNoteSchema`     | Patient name, details 20+ chars          |

---

## 🤖 AI Features

| Feature                    | Location                          | Service Function            |
|----------------------------|-----------------------------------|-----------------------------|
| Patient AI wellness chat   | Patient → Messages → MindCare AI  | `getAIWellnessReply()`      |
| SOAP session note gen      | Doctor → Session Notes            | `generateSessionNote()`     |
| Q&A answer drafting        | Doctor → Q&A Board                | `answerPatientQuestion()`   |
| Treatment plan suggestion  | Available in `aiService.js`       | `suggestTreatmentPlan()`    |

**For production**: replace direct Anthropic calls with your backend proxy endpoint in `src/services/aiService.js`.

---

## 📦 Tech Stack

| Tool               | Purpose                        |
|--------------------|-------------------------------|
| React 18           | UI framework                  |
| Vite 5             | Build tool + dev server       |
| React Router 6     | Client-side routing           |
| Axios              | HTTP client with interceptors |
| react-hook-form    | Form state management         |
| Zod                | Schema validation             |
| Anthropic Claude   | AI features                   |
| Vanilla CSS        | Custom design system          |

---

## 🏗️ Build for Production

```bash
npm run build
# Output in dist/
```

⚠️ Before deploying:
1. Remove `VITE_ANTHROPIC_API_KEY` from `.env` — use a backend proxy instead
2. Set `VITE_API_BASE_URL` to your production backend URL
3. Never commit `.env` to git (it's in `.gitignore`)

---

## 🔒 Security Notes

- JWT stored in `localStorage` — for high-security apps, consider `httpOnly` cookies
- API key never sent to browser in production — use backend proxy
- All protected routes enforce role-based access
- Form inputs validated client-side (Zod) AND should be validated server-side too
- `.gitignore` configured to never commit `.env` or `node_modules`
