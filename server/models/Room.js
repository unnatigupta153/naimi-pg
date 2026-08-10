import mongoose from 'mongoose'

const roomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    sharing: { type: String, required: true },
    rent: { type: Number, required: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Room', roomSchema)
