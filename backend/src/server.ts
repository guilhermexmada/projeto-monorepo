import express, { Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { sequelize } from './config/database'
import { User } from './models/User'
import { appRoutes } from './routes/index'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// middlewares
app.use(cors())
app.use(express.json())
app.use('/api', appRoutes)

// rota de Health Check (já existe interface para Request e Response)
app.get('/api/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'OK',
        message: 'Servidor Backend rodando com sucesso',
        timestamp: new Date().toISOString()
    })
})

async function main() {
    try {
        await sequelize.authenticate()
        console.log(`Conexão com o PostgreSQL realizada com sucesso`)

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`)
            console.log(`Health Check disponível em: http://localhost:${PORT}/api/health`)
        })
    } catch (error) {
        console.error(`Erro ao conectar com o banco de dados: ${error}`)
    }
}

main()