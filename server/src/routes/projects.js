import { Router } from 'express'
import Project from '../models/Project.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)

router.post('/save', async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, user: req.userId })
    res.status(201).json(project)
  } catch (err) {
    next(err)
  }
})

router.get('/list', async (req, res, next) => {
  try {
    const projects = await Project.find({ user: req.userId }).sort({ createdAt: -1 })
    res.json(projects)
  } catch (err) {
    next(err)
  }
})

router.put('/:id', async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true })
    if (!project) return res.status(404).json({ message: 'Project not found' })
    res.json(project)
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const result = await Project.findOneAndDelete({ _id: req.params.id, user: req.userId })
    if (!result) return res.status(404).json({ message: 'Project not found' })
    res.json({ message: 'Deleted' })
  } catch (err) {
    next(err)
  }
})

export default router
