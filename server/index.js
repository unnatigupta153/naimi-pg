import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import inquiryRoutes from './routes/inquiries.js'
import roomRoutes from './routes/rooms.js'

dotenv.config()

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/rooms', roomRoutes)

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Naimi PG server running on port ${PORT}`))
})
