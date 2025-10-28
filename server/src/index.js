import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { nanoid } from 'nanoid'
import { connectDB } from './db.js'
import Event from './models/Event.js'

const app = express()
app.use(express.json())
app.use(cors())
app.use(helmet())
app.use(morgan('dev'))

const PORT = process.env.PORT || 5001
const DB_URL = process.env.DB_URL || 'memory'

// In-memory fallback for MVP demo
const mem = { events: [] }
let useDb = false

// Connect to MongoDB if configured
;(async () => {
  useDb = await connectDB(DB_URL)
  if (!useDb) {
    console.warn('[DB] Using in-memory store for events. Data will reset on restart.')
  }
})()

// Mappers to keep API shape consistent with frontend (id instead of _id)
const mapEvent = (e) => ({
  id: (e._id ? e._id.toString() : e.id),
  title: e.title,
  date: e.date,
  createdAt: e.createdAt || new Date().toISOString(),
  bannerUrl: e.bannerUrl || ''
})

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime(), useDb }))

// Events
app.get('/api/events', async (req, res) => {
  try {
    if (useDb) {
      const list = await Event.find({}).sort({ date: -1, createdAt: -1 }).lean()
      return res.json(list.map(mapEvent))
    } else {
      const sorted = [...mem.events].sort((a, b) => new Date(b.date) - new Date(a.date))
      return res.json(sorted.map(mapEvent))
    }
  } catch (err) {
    console.error('GET /api/events error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/events', async (req, res) => {
  try {
    const { title, date } = req.body
    if (!title || !date) return res.status(400).json({ error: 'Missing title or date' })

    if (useDb) {
      const created = await Event.create({ title, date })
      return res.status(201).json(mapEvent(created))
    } else {
      const ev = { id: nanoid(8), title, date, createdAt: new Date().toISOString() }
      mem.events.push(ev)
      return res.status(201).json(mapEvent(ev))
    }
  } catch (err) {
    console.error('POST /api/events error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params
    if (useDb) {
      const found = await Event.findById(id).lean()
      if (!found) return res.status(404).json({ error: 'Not found' })
      return res.json(mapEvent(found))
    } else {
      const ev = mem.events.find(e => e.id === id)
      if (!ev) return res.status(404).json({ error: 'Not found' })
      return res.json(mapEvent(ev))
    }
  } catch (err) {
    console.error('GET /api/events/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// Auth (mock)
app.post('/api/auth/login', (req, res) => {
  const { email } = req.body
  if (!email) return res.status(400).json({ error: 'Email required' })
  res.json({ token: 'mock-token', email })
})

app.listen(PORT, () => {
  console.log(`JBAlive API running on :${PORT}`)
})
