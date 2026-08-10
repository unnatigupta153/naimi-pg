import { Router } from 'express'
import Room from '../models/Room.js'

const router = Router()

// GET /api/rooms - list all room categories with rent
router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find().sort({ rent: -1 })
    res.json(rooms)
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching rooms.' })
  }
})

export default router
