# TaskPlanet Social Pro 🚀

> A production-ready full-stack social media platform — Instagram × LinkedIn hybrid — built with React, Material UI, Node.js, MongoDB, and Socket.io.

![TaskPlanet Social Pro](https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![Socket.io](https://img.shields.io/badge/Socket.io-4.x-010101?style=for-the-badge&logo=socketdotio)

---

## ✨ Features

### Core
- 🔐 **JWT Authentication** — Secure login/signup with bcrypt password hashing & persistent sessions
- 📝 **Post Creation** — Text + image posts with Cloudinary auto-compression
- 🌍 **Global Feed** — Real-time feed with infinite scroll
- ❤️ **Like System** — Optimistic UI toggle like/unlike
- 💬 **Comments** — Real-time comments with optimistic updates
- ⚡ **Real-time** — Socket.io broadcasts for new posts, likes, comments

### Advanced
- 🌙 **Dark Mode** — Full dark/light toggle, persisted to localStorage
- ♾️ **Infinite Scroll** — IntersectionObserver-based, no pagination buttons
- 💀 **Skeleton Loaders** — Pixel-perfect loading placeholders
- 🔔 **Toast Notifications** — Success/error feedback on every action
- 📱 **Fully Responsive** — Mobile-first, desktop sidebar, bottom nav
- 🏷️ **Hashtag Styling** — #hashtags and @mentions highlighted in blue

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| UI Components | Material UI v5 |
| State | React Context + Hooks |
| Routing | React Router v6 |
| Real-time | Socket.io-client |
| HTTP Client | Axios |
| Toasts | react-hot-toast |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Images | Cloudinary |
| Validation | express-validator |
| Real-time Server | Socket.io |

---

## 📁 Project Structure

```
taskplanet-social/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Sticky navbar with glass morphism
│   │   │   ├── SearchBar.jsx       # Search + dark mode toggle
│   │   │   ├── CreatePost.jsx      # Post creation card
│   │   │   ├── PostCard.jsx        # Individual post (optimistic UI)
│   │   │   ├── Feed.jsx            # Infinite scroll feed + Socket.io
│   │   │   ├── FilterChips.jsx     # Horizontal filter chips
│   │   │   ├── BottomNav.jsx       # Mobile bottom navigation
│   │   │   ├── SkeletonCard.jsx    # Loading skeleton
│   │   │   └── AuthModal.jsx       # Login/signup modal
│   │   ├── pages/
│   │   │   ├── HomePage.jsx        # Main feed page
│   │   │   ├── LoginPage.jsx       # Login page
│   │   │   └── SignupPage.jsx      # Signup page
│   │   ├── context/
│   │   │   ├── AuthContext.jsx     # Auth state (JWT)
│   │   │   └── ThemeContext.jsx    # Dark/light mode
│   │   ├── services/
│   │   │   └── api.js              # Axios + all API calls
│   │   ├── hooks/
│   │   │   └── useInfiniteScroll.js # IntersectionObserver hook
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                     # Node.js + Express backend
    ├── controllers/
    │   ├── authController.js       # register, login, getMe
    │   ├── postController.js       # CRUD + like + comment
    │   └── userController.js       # Profile
    ├── routes/
    │   ├── auth.js
    │   ├── posts.js
    │   └── users.js
    ├── models/
    │   ├── User.js                  # User schema (bcrypt hook)
    │   └── Post.js                  # Post schema (comments sub-doc)
    ├── middleware/
    │   └── auth.js                  # JWT verification
    ├── config/
    │   └── db.js                    # MongoDB connection
    ├── utils/
    │   └── cloudinary.js            # Upload/delete helpers
    ├── server.js                    # Express + Socket.io entry
    └── package.json
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free M0 cluster)
- Cloudinary account (free tier)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd taskplanet-social

# Install backend
cd server
npm install

# Install frontend
cd ../client
npm install
```

### 2. Configure Environment Variables

**Backend** (`server/.env`):
```bash
cp server/.env.example server/.env
```
Fill in:
```
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/taskplanet-social
JWT_SECRET=your_super_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

**Frontend** (`client/.env`):
```bash
cp client/.env.example client/.env
```
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### 3. Run Development Servers

Open two terminals:

```bash
# Terminal 1 – Backend
cd server
npm run dev

# Terminal 2 – Frontend
cd client
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 🌐 API Reference

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register |
| POST | `/api/auth/login` | ❌ | Login |
| GET | `/api/auth/me` | ✅ | Get current user |

### Posts
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/posts?page=1&limit=10&filter=all` | ❌ | Get feed |
| POST | `/api/posts` | ✅ | Create post (multipart) |
| DELETE | `/api/posts/:id` | ✅ | Delete own post |
| PUT | `/api/posts/:id/like` | ✅ | Toggle like |
| POST | `/api/posts/:id/comment` | ✅ | Add comment |

### Users
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users/:id` | ✅ | Get user profile |
| PUT | `/api/users/profile` | ✅ | Update profile |

---

## 🚀 Deployment

### Backend → Render

1. Push `server/` to GitHub

2. Create a new **Web Service** on [render.com](https://render.com)

3. Settings:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**: Node 18+

4. Add Environment Variables in Render dashboard

### Frontend → Vercel

1. Push `client/` to GitHub

2. Import project on [vercel.com](https://vercel.com)

3. Settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. Add Environment Variable:
   - `VITE_API_URL` = your Render backend URL (e.g., `https://taskplanet-api.onrender.com`)
   - `VITE_SOCKET_URL` = same Render URL

---

## 🔐 Security

- Passwords hashed with **bcrypt** (12 salt rounds)
- **JWT** tokens verified on every protected request
- **express-validator** validates all user inputs
- **CORS** configured with explicit allowed origins
- File uploads limited to 10MB, only image types accepted
- No passwords returned in any API response (`select: false`)

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#2563EB` (Blue) |
| Secondary | `#7C3AED` (Purple) |
| Gradient | `135deg, #2563EB → #7C3AED` |
| Heart | `#EF4444` |
| Dark BG | `#0F172A` |
| Card BG (dark) | `#1E293B` |
| Font | Inter (Google Fonts) |
| Border Radius | 12–16px |

---

## 📸 Screenshots

> Run the app locally and visit `http://localhost:5173`

---

## 🤝 Contributing

1. Fork the repo  
2. Create a feature branch (`git checkout -b feature/amazing`)  
3. Commit changes (`git commit -m 'Add amazing feature'`)  
4. Push and open a Pull Request

---

## 📄 License

MIT © 2024 TaskPlanet Social Pro
