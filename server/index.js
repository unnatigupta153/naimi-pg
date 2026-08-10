import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import inquiryRoutes from './routes/inquiries.js'
import roomRoutes from './routes/rooms.js'

dotenv.config()

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  database: mongoose.connection.readyState === 1 ? 'mongodb' : 'demo-memory',
}))
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/rooms', roomRoutes)

const PORT = process.env.PORT || 5000

connectDB().finally(() => {
  app.listen(PORT, () => console.log(`Naimi PG server running on port ${PORT}`))
})
