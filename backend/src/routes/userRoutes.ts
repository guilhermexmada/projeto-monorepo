import { Router, Request, Response } from 'express'
import { User } from '../models/User'
import { UserController } from '../controllers/UserController'

const router = Router()

// mapeamento dos verbos HTTP
router.get('/', UserController.index)
router.get('/:id', UserController.show)
router.post('/', UserController.create)
router.put('/:id', UserController.update)
router.delete('/:id', UserController.delete)

export { router as userRoutes }