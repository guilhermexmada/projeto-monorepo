import { Router, Request, Response } from 'express'
import { User } from '../models/User'

const router = Router()

// GET /api/users - listar todos os usuários
router.get('/', async (req: Request, res: Response) => {
    try {
        const usuarios = await User.findAll({
            attributes: ['id', 'nome', 'email', 'createdAt']
        })

        return res.status(200).json(usuarios)
    } catch (error: any) { // error: any -> permite tipar classes customizadas dos erros (o mais correto seria um catch para cada erro)
        return res.status(500).json({ erro: `Erro ao listar usuários`, detalhe: error.message })
    }
})

// POST /api/users - cadastrar novo usuário
router.post('/', async (req: Request, res: Response) => {
    try {
        const { nome, email, senha_hash } = req.body
        if (!nome || !email || !senha_hash) {
            res.status(400).json({ erro: `Nome, e-mail e senha são obrigatórios` })
        }

        const novoUsuario = await User.create({
            nome,
            email,
            senha_hash
        })

        return res.status(201).json(novoUsuario)
    } catch (error: any) { // error: any -> permite tipar classes customizadas dos erros (o mais correto seria um catch para cada erro)
        return res.status(500).json({ erro: `Erro ao cadastrar usuário`, detalhe: error.message })
    }
})

// GET /api/users/:id - buscar usuário por ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const usuario = await User.findByPk(Number(id), {
            attributes: ['id', 'nome', 'email', 'createdAt']
        })

        if (!usuario) {
            return res.status(404).json({ erro: `Usuário não encontrado` })
        }

        return res.status(200).json(usuario)

    } catch (error: any) {
        return res.status(500).json({ erro: `Erro ao buscar usuário`, detalhe: error.message })
    }
})

export { router as userRoutes }