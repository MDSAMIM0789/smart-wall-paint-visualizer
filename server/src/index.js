import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import path from 'path'
import { fileURLToPath } from 'url'

import authRoutes from './routes/auth.js'
import colorRoutes from './routes/colors.js'
import textureRoutes from './routes/textures.js'
import uploadRoutes from './routes/upload.js'
import projectRoutes from './routes/projects.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }))
app.use(express.json({ limit: '15mb' }))
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

app.use('/api/auth', authRoutes)
app.use('/api/colors', colorRoutes)
app.use('/api/textures', textureRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/project', projectRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/smartpaint')
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`SmartPaint API running on port ${PORT}`))
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    // Still start the API so /api/health and stateless routes work in dev
    app.listen(PORT, () => console.log(`SmartPaint API running on port ${PORT} (no DB)`))
  })
