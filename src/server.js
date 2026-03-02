import express from 'express'
import cors from 'cors'
import { PORT } from './config/env-config.js'
import usuarioRoutes from './routes/usuario-routes.js'
import { errorMiddleware } from './middlewares/error-middleware.js'

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
app.use(express.static(path.join(__dirname, '../frontend')));

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: 'http://127.0.0.1:5501', // seu front rodando no Live Server
  credentials: true
}))

app.use(usuarioRoutes)
app.use(errorMiddleware)

app.listen(PORT, ()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})