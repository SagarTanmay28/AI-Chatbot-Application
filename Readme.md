
# 💬 AI Chatbot — Real-Time Application

> A real-time AI chat application built with Node.js, Express, EJS, and Socket.io, backed by MongoDB for persistence and a local/open-source LLM for AI response generation.

---

## ✨ What This App Does

- 🔐 User registration and login with session-based authentication
- 🛡️ Protected routes via authentication middleware
- 💬 Real-time, bidirectional chat powered by Socket.io
- 🤖 AI response generation through a dedicated service layer
- 🗂️ Persistent chat and user data stored in MongoDB
- 🖥️ Server-rendered views (EJS) for home, login, and registration pages
- 🧩 Modular Express architecture with clearly separated routes, controllers, models, and services

---

## 🧩 Tech Stack

| Layer | Technologies |
|---|---|
| **Runtime** | Node.js |
| **Web Framework** | Express.js |
| **Templating** | EJS |
| **Real-Time Communication** | Socket.io |
| **Database** | MongoDB |
| **AI / Inference** | Local / open-source LLM (via `ai.service.js`) |
| **Frontend Assets** | Vanilla JS, CSS |

---

## 🔐 Why the Authentication Design Stands Out

- `src/middleware/auth.middleware.js` guards protected routes, validating the session before allowing requests through
- `src/controllers/auth.controller.js` handles registration and login logic
- `src/models/user.model.js` defines the user schema stored in MongoDB
- Session-based auth keeps chat routes and views locked down to authenticated users only

---

## 📊 Feature Highlights

### Real-Time Chat Engine
`src/socket/socket.server.js` manages the Socket.io connection lifecycle, receiving messages from `public/scripts/chat.js` on the client and routing them through the AI service — enabling live, bidirectional conversation without page reloads.

### AI Response Generation
`src/services/ai.service.js` handles the interface to the local/open-source LLM, generating responses that are streamed back to the client over the socket connection.

### Persistent Chat History
`src/models/chat.model.js` stores conversation data in MongoDB, so messages persist across sessions and reconnects instead of living only in memory.

### Clean Separation of Concerns
Routes, controllers, models, services, and socket logic are each isolated into their own directories — making the codebase easy to navigate and extend.

---

## 📁 Project Structure

```
cohort-project/
├── .gitignore
├── package.json
├── package-lock.json
├── server.js                      # Application entry point
├── public/
│   ├── scripts/
│   │   ├── chat.js                # Client-side chat logic (Socket.io client)
│   │   └── utils.js               # Shared frontend utility functions
│   └── styles/
│       ├── auth-form.css          # Login/register form styling
│       ├── chat.css               # Chat interface styling
│       └── theme.css              # Global theme/design tokens
├── src/
│   ├── app.js                     # Express app configuration
│   ├── controllers/
│   │   └── auth.controller.js     # Registration/login logic
│   ├── db/
│   │   └── db.js                  # MongoDB connection setup
│   ├── middleware/
│   │   └── auth.middleware.js     # Route protection / session validation
│   ├── models/
│   │   ├── chat.model.js          # Chat message schema
│   │   └── user.model.js          # User schema
│   ├── routes/
│   │   ├── auth.routes.js         # Auth endpoints
│   │   └── index.routes.js        # Core application routes
│   ├── services/
│   │   └── ai.service.js          # LLM integration / response generation
│   └── socket/
│       └── socket.server.js       # Socket.io server setup and event handlers
└── views/
    ├── home.ejs                   # Main chat interface
    ├── login.ejs                  # Login page
    └── register.ejs               # Registration page
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js and npm
- MongoDB (local instance or connection string)
- A local LLM inference server running and reachable by `ai.service.js`

### Installation

```bash
git clone <repository-url>
cd cohort-project
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/cohort-project
SESSION_SECRET=your_session_secret
LLM_ENDPOINT=http://localhost:11434
```

### Run the Application

```bash
node server.js
```

The app will be available at `http://localhost:3000`.

---

## 🗺️ End-to-End Flow

**Registration/Login:** `views/register.ejs` or `views/login.ejs` → `routes/auth.routes.js` → `controllers/auth.controller.js` → `models/user.model.js` → MongoDB

**Chat:** `public/scripts/chat.js` (Socket.io client) → `socket/socket.server.js` → `services/ai.service.js` → LLM response → streamed back over the socket → persisted via `models/chat.model.js`

**Protected Access:** `middleware/auth.middleware.js` validates the session before allowing access to `home.ejs` and chat functionality

---

## 🛣️ Roadmap — Upcoming Features

- 🔑 **OAuth Login (Google/GitHub)** — Sign in with existing Google or GitHub accounts, reducing signup friction alongside the current session-based auth flow
- 📎 **File/Image Sharing in Chat** — Allow users to send attachments alongside text messages
- 🌐 **Multi-Room / Multi-Session Support** — Let users maintain multiple separate conversation threads with the AI
- 📱 **Responsive Mobile UI** — Extend the current EJS/CSS frontend for a better mobile chat experience
