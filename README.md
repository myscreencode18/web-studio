# Nexus Studio — Intelligent Digital Systems

A premium, full-stack technology studio website built with the MERN stack, featuring a dark cinematic aesthetic with glassmorphism, smooth animations, and a complete contact system.

---

## Tech Stack

### Frontend
- **React 18** + **Vite** — Fast, modern frontend build
- **Tailwind CSS** — Utility-first styling with custom design tokens
- **Framer Motion** — Cinematic page and scroll animations
- **React Type Animation** — Typewriter hero effect
- **React Intersection Observer** — Scroll-triggered reveals
- **Lucide React** — Consistent icon system
- **React Hot Toast** — Elegant notifications

### Backend
- **Node.js** + **Express** — API server
- **MongoDB** + **Mongoose** — Database & ODM
- **Nodemailer** — Email notifications
- **express-rate-limit** — Rate limiting
- **express-validator** — Input validation
- **Helmet** — Security headers

---

## Project Structure

```
nexus-studio/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   ├── sections/      # All homepage sections
│   │   │   └── ui/            # CustomCursor, ScanLine, etc.
│   │   ├── hooks/             # useReveal scroll hook
│   │   ├── pages/             # HomePage
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                    # Express backend
│   ├── config/                # Database connection
│   ├── controllers/           # Business logic
│   ├── middleware/             # Custom middleware
│   ├── models/                # Mongoose models
│   ├── routes/                # API routes
│   └── index.js
│
└── package.json               # Root scripts
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/nexus-studio.git
cd nexus-studio

# Install all dependencies
npm run install:all

# Set up environment variables
cp server/.env.example server/.env
# Edit server/.env with your MongoDB URI and email credentials
```

### Development

```bash
# Run both client and server concurrently
npm run dev

# Client runs on http://localhost:3000
# Server runs on http://localhost:5000
```

### Production Build

```bash
npm run build
# Outputs to client/dist/
```

---

## Homepage Sections

| Section | Description |
|---|---|
| **Hero** | Animated typewriter, floating orbs, CTA buttons |
| **Trust Strip** | Scrolling tech marquee, positioning statement |
| **Services** | 3 glassmorphism cards with hover effects |
| **Projects** | 5 case study cards: problem → solution → outcome |
| **Process** | 4-step methodology with connecting lines |
| **Technology** | 6 tech category cards with pill tags |
| **About** | Philosophy and core values |
| **Contact** | Form + direct contact options |

---

## Design System

| Token | Value |
|---|---|
| Background | `#060608` (obsidian) |
| Surface | `#13131f` |
| Accent Cyan | `#00e5ff` |
| Accent Violet | `#7c3aed` |
| Accent Indigo | `#4f46e5` |
| Display Font | Bebas Neue |
| Heading Font | Syne |
| Body Font | DM Sans |
| Mono Font | JetBrains Mono |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/contact` | Submit project brief |
| `GET` | `/api/contact` | Get all contacts (admin) |

---

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexus-studio
NODE_ENV=development
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-app-password
CLIENT_URL=http://localhost:3000
```

---

## Customization

1. **Brand**: Update `NEXUS STUDIO` in `Navbar.jsx` and `Footer.jsx`
2. **Colors**: Edit `tailwind.config.js` color tokens
3. **Services**: Update `services` array in `ServicesSection.jsx`
4. **Projects**: Update `projects` array in `ProjectsSection.jsx`
5. **Tech Stack**: Update `techCategories` in `TechSection.jsx`
6. **Contact**: Update email and social links in `Footer.jsx`

---

## License

MIT — Free to use and customize for your studio.
