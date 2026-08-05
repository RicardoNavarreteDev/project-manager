import colors from 'colors'
import server from './server'
import { connectDB } from './config/db'
import { env } from './config/env'

const startServer = async () => {
  try {
    await connectDB()
    server.listen(env.PORT, () => {
      console.log(colors.cyan.bold(`REST API funcionando en el puerto ${env.PORT}` ))
    })
  } catch (error) {
    console.log(colors.red.bold('No fue posible iniciar el servidor'))
    process.exit(1)
  }
}

startServer()
