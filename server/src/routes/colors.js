import { Router } from 'express'
import Color from '../models/Color.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const colors = await Color.find()
    res.json(colors)
  } catch (err) {
    next(err)
  }
})

export default router
