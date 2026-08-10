import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import Room from './models/Room.js'
import mongoose from 'mongoose'

dotenv.config()

const rooms = [
  { id: 'single', name: 'Single Room', sharing: 'Private, AC', rent: 25000 },
  { id: 'master', name: 'Master Bedroom', sharing: '2 Sharing, AC', rent: 18000 },
  { id: 'common', name: 'Common Bedroom', sharing: '2 Sharing, AC', rent: 17000 },
  { id: 'hall', name: 'Hall Sharing', sharing: '2 Sharing, AC', rent: 14000 },
]

async function seed() {
  await connectDB()
  for (const r of rooms) {
    await Room.findOneAndUpdate({ id: r.id }, r, { upsert: true, new: true })
  }
  console.log('Rooms seeded.')
  await mongoose.disconnect()
}

seed()
