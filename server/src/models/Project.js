import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    originalImageUrl: { type: String, required: true },
    resultImageUrl: { type: String, required: true },
    appliedColor: { type: String },
    appliedTexture: { type: String },
  },
  { timestamps: true }
)

export default mongoose.model('Project', projectSchema)
