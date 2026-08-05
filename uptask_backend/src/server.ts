import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import { corsConfig } from './config/cors'
import authRoutes from './routes/authRoutes'
import projectRoutes from './routes/projectRoutes'
import { apiRateLimiter, authRateLimiter } from './config/rateLimit'

const app = express()
//iniciamos cors y le pasamos nuestra configuracion
app.use(cors(corsConfig))
app.use(helmet())
app.use(apiRateLimiter)

//Loggin
app.use(morgan('dev'))
//habilitar la lectura de datos json
app.use(express.json())
//Routes
app.use('/api/auth', authRateLimiter, authRoutes)
app.use('/api/projects', projectRoutes)

export default app
