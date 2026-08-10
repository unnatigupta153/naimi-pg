import { Router } from 'express'
import Inquiry from '../models/Inquiry.js'

const router = Router()

// POST /api/inquiries - create a new enquiry from the contact form
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, roomType, message } = req.body
    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone are required.' })
    }
    const inquiry = await Inquiry.create({ name, phone, email, roomType, message })
    res.status(201).json(inquiry)
  } catch (err) {
    res.status(500).json({ message: 'Server error while saving enquiry.' })
  }
})

// GET /api/inquiries - list enquiries (basic admin use, no auth wired up yet)
router.get('/', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 })
    res.json(inquiries)
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching enquiries.' })
  }
})

export default router
