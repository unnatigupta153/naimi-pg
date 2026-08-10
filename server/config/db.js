import mongoose from 'mongoose'

export async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('MONGODB_URI is not set. Running in demo mode with in-memory enquiries.')
    return false
  }
  try {
    await mongoose.connect(uri)
    console.log('MongoDB connected')
    return true
  } catch (err) {
    console.warn('MongoDB connection unavailable. Running in demo mode:', err.message)
    return false
  }
}
