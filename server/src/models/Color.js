import mongoose from 'mongoose'

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true },
  rgb: { type: String, required: true },
  family: { type: String, required: true },
  collection: [{ type: String }],
})

export default mongoose.model('Color', colorSchema)
