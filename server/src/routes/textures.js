import { Router } from 'express'
import Texture from '../models/Texture.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const textures = await Texture.find()
    res.json(textures)
  } catch (err) {
    next(err)
  }
})

export default router
