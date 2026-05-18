# Anuj Pal — Portfolio (MERN Stack)

A full-stack portfolio website built with **MongoDB, Express.js, React.js, Node.js**, Framer Motion, Tailwind CSS, and Lenis smooth scrolling.

---

## ✨ Features

- ⚡ **Lenis smooth scrolling** — buttery-smooth page navigation
- 🎞 **Framer Motion animations** — staggered reveals, hover effects, page transitions
- 🖱 **Custom cursor** — magnetic dot + ring cursor (desktop)
- 📝 **Working contact form** — saves messages to MongoDB via Express API
- 📊 **Animated skill bars** with category tabs
- 🎯 **TypeAnimation** — live typing hero text
- 📈 **CountUp stats** — animated number counters
- 🌙 **Dark theme** with grain texture, glow blobs, animated grid
- 📱 **Fully responsive** — mobile-first layout

---

## 📁 Project Structure

```
portfolio-mern/
├── package.json              ← Root (run both together)
│
├── client/                   ← React.js Frontend (Vite)
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx           ← Lenis setup, router, Toaster
│       ├── index.css         ← Tailwind + custom styles
│       ├── hooks/
│       │   └── useReveal.js  ← Intersection observer hook
│       └── components/
│           ├── CustomCursor.jsx
│           ├── Navbar.jsx
│           ├── Hero.jsx
│           ├── About.jsx
│           ├── Skills.jsx
│           ├── Experience.jsx
│           ├── Projects.jsx
│           ├── Certifications.jsx
│           ├── Contact.jsx   ← POSTs to /api/contact
│           └── Footer.jsx
│
└── server/                   ← Node.js + Express Backend
    ├── index.js              ← Entry point, MongoDB connection
    ├── .env.example
    ├── models/
    │   └── Contact.js        ← Mongoose schema
    ├── controllers/
    │   └── contactController.js
    └── routes/
        └── contact.js        ← POST/GET /api/contact
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local) or MongoDB Atlas (free cloud)

### 1. Clone / Download the project

```bash
cd portfolio-mern
```

### 2. Install all dependencies

```bash
npm run setup
```

### 3. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
# OR MongoDB Atlas:
# MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/portfolio
NODE_ENV=development
```

### 4. Run the full stack

```bash
# From the root folder:
npm run dev
```

This starts:
- 🖥 **React frontend** → http://localhost:5173
- ⚙️ **Express API** → http://localhost:5000

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/contact` | Submit contact message → saves to MongoDB |
| GET | `/api/contact` | Fetch all messages (admin) |

### POST `/api/contact` — Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Job Opportunity",
  "message": "Hi Anuj, I'd love to discuss..."
}
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, Vite |
| Styling | Tailwind CSS, custom CSS |
| Animations | Framer Motion, Lenis |
| Icons | React Icons |
| Type effects | react-type-animation |
| Numbers | react-countup |
| HTTP | Axios |
| Toasts | react-hot-toast |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Security | Helmet, express-rate-limit, express-validator |
| Dev | Nodemon, Concurrently |

---

## 📦 Deployment

### Frontend (Vercel / Netlify)
```bash
cd client && npm run build
# Deploy the `dist/` folder
```

### Backend (Railway / Render / Heroku)
```bash
cd server
# Set MONGO_URI and PORT as env vars on your platform
npm start
```

---

## 📝 Customisation

- Edit resume data in each component file (Hero, About, Skills, Experience, Projects)
- Update colors in `tailwind.config.js` (`lime`, `violet`, `ink`, `surface`)
- Change fonts in `index.html` (Google Fonts / Fontshare links)

---

Built with ❤️ by **Anuj Pal** · anujpaldev@gmail.com
