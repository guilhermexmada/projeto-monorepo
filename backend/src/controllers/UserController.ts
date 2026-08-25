import { Request, Response } from 'express'
import { User } from '../models/User'

export class UserController {
    // GET /api/users - lista todos os usuários
    public static async index(req: Request, res: Response): Promise<Response> {
        try {
            const users = await User.findAll({
                attributes: ['id', 'nome', 'email', 'createdAt', 'updatedAt']
            })
            return res.status(200).json({ users })
        } catch (error: any) {
            return res.status(500).json({ erro: 'Erro ao listar usuários', detalhe: error.message })
        }
    }
    // POST /api/users/id - busca um usuário por ID
    public static async show(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params
            const user = await User.findByPk(Number(id), {
                attributes: ['id', 'nome', 'email', 'createdAt', 'updatedAt']
            })
            if (!user) {
                return res.status(404).json({ erro: 'Usuário não encontrado' })
            }
            return res.status(200).json({ user })
        } catch (error: any) {
            return res.status(500).json({ erro: 'Erro ao buscar usuário', detalhe: error.message })
        }
    }
    // POST /api/users - cadastra novo usuário
    public static async create(req: Request, res: Response): Promise<Response> {
        try {
            const { nome, email, senha_hash } = req.body
            if (!nome || !email || !senha_hash) {
                return res.status(400).json({ erro: 'Os campos nome, e-mail e senha são obrigatórios' })
            }
            const newUser = await User.create({ nome, email, senha_hash })

            return res.status(201).json({
                id: newUser.id,
                nome: newUser.nome,
                email: newUser.email,
                createdAt: newUser.createdAt
            })
        } catch (error: any) {
            return res.status(500).json({ erro: 'Erro ao cadastrar usuário', detalhe: error.message })
        }
    }
    // UPDATE /api/users/id - atualiza usuário existente
    public static async update(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params
            const { nome, email } = req.body

            const user = await User.findByPk(Number(id))

            if (!user) {
                return res.status(404).json({ erro: 'Usuário não encontrado' })
            }

            if(nome) user.nome = nome
            if(email) user.email = email

            await user.save()

            return res.status(200).json({
                id: user.id,
                email: user.email,
                nome: user.nome,
                createdAt: user.createdAt
            })
        } catch (error: any) {
            return res.status(500).json({ erro: 'Erro ao atualizar usuário', detalhe: error.message })
        }
    }
    // DELETE /api/users/id - remove um usuário
    public static async delete(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params
            const user = await User.findByPk(Number(id))
            if (!user) {
                return res.status(404).json({ erro: 'Usuário não encontrado' })
            }
            await user.destroy()
            return res.status(204).send() // HTTP 204 = no content
        } catch (error: any) {
            return res.status(500).json({ erro: 'Erro ao excluir usuário', detalhe: error.message })
        }
    }
}