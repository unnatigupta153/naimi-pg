import { Router } from 'express'
import Inquiry from '../models/Inquiry.js'

const router = Router()
const demoInquiries = []

// POST /api/inquiries - create a new enquiry from the contact form
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, roomType, message } = req.body
    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone are required.' })
    }
    const inquiryData = { name, phone, email, roomType, message }
    const inquiry = Inquiry.db.readyState === 1
      ? await Inquiry.create(inquiryData)
      : { ...inquiryData, status: 'new', createdAt: new Date(), _id: `demo-${Date.now()}` }
    if (Inquiry.db.readyState !== 1) demoInquiries.unshift(inquiry)
    res.status(201).json(inquiry)
  } catch (err) {
    res.status(500).json({ message: 'Server error while saving enquiry.' })
  }
})

// GET /api/inquiries - list enquiries (basic admin use, no auth wired up yet)
router.get('/', async (req, res) => {
  try {
    const inquiries = Inquiry.db.readyState === 1
      ? await Inquiry.find().sort({ createdAt: -1 })
      : demoInquiries
    res.json(inquiries)
  } catch (err) {
    res.status(500).json({ message: 'Server error while fetching enquiries.' })
  }
})

export default router
