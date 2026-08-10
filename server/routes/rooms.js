import { Router } from 'express'
import Room from '../models/Room.js'

const router = Router()
const demoRooms = [
  { id: 'single', name: 'Single Room', rent: 25000, description: 'Private room with a calm, focused setup.' },
  { id: 'master', name: 'Master Room', rent: 18000, description: 'Spacious room with extra storage and comfort.' },
  { id: 'common', name: 'Common Room', rent: 17000, description: 'Bright shared room with a friendly community feel.' },
  { id: 'hall', name: 'Hall Space', rent: 14000, description: 'Smart, affordable living for the essentials.' },
]

// GET /api/rooms - list all room categories with rent
router.get('/', async (req, res) => {
  try {
    const rooms = Room.db.readyState === 1
      ? await Room.find().sort({ rent: -1 })
      : demoRooms
    res.json(rooms)
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching rooms.' })
  }
})

export default router
