// import express from 'express'
// import cors from 'cors'
// import helmet from 'helmet'
// import morgan from 'morgan'
// import dotenv from 'dotenv'
// import { connectDB } from './config/db.js'
// import contactRoutes from './routes/contact.js'

// dotenv.config()

// const app = express()
// const PORT = process.env.PORT || 5000

// // ── Middleware ─────────────────────────────────────────────
// app.use(helmet())
// app.use(morgan('dev'))
// app.use(cors({
//   origin: process.env.CLIENT_URL || 'http://localhost:3000',
//   methods: ['GET', 'POST'],
//   credentials: true,
// }))
// app.use(express.json({ limit: '10kb' }))
// app.use(express.urlencoded({ extended: true }))

// // ── Database ───────────────────────────────────────────────
// connectDB()

// // ── Routes ─────────────────────────────────────────────────
// app.use('/api/contact', contactRoutes)

// app.get('/api/health', (req, res) => {
//   res.json({ status: 'ok', timestamp: new Date().toISOString() })
// })

// // ── 404 ────────────────────────────────────────────────────
// app.use((req, res) => {
//   res.status(404).json({ message: 'Route not found' })
// })

// // ── Error Handler ──────────────────────────────────────────
// app.use((err, req, res, next) => {
//   console.error(err.stack)
//   res.status(err.status || 500).json({
//     message: err.message || 'Internal Server Error',
//     ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
//   })
// })

// app.listen(PORT, () => {
//   console.log(`\n🚀 Nexus Studio Server running on port ${PORT}`)
//   console.log(`   Environment: ${process.env.NODE_ENV || 'development'}\n`)
// })


/**
 * index.js  ← REPLACE server/index.js
 *
 * One change from original:
 *   cors methods updated: added 'PATCH' (needed for status/read/starred endpoints)
 */

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import contactRoutes from './routes/contact.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ─────────────────────────────────────────────────────
app.use(helmet())
app.use(morgan('dev'))
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PATCH'],   // ← PATCH added
  credentials: true,
}))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// ── Database ───────────────────────────────────────────────────────
connectDB()

// ── Routes ─────────────────────────────────────────────────────────
app.use('/api/contact', contactRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── 404 ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// ── Error handler ──────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

app.listen(PORT, () => {
  console.log(`\n🚀 Nexus Studio Server running on port ${PORT}`)
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}\n`)
})
