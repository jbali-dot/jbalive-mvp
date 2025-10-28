import mongoose from 'mongoose'

export async function connectDB(uri) {
  if (!uri || uri === 'memory') {
    console.warn('[DB] No DB_URL provided or set to "memory". Running in in-memory mode.')
    return false
  }
  try {
    mongoose.set('strictQuery', true)
    await mongoose.connect(uri, { dbName: 'jbalive' })
    console.log('[DB] MongoDB connected')
    return true
  } catch (err) {
    console.error('[DB] MongoDB connection error:', err.message)
    return false
  }
}
