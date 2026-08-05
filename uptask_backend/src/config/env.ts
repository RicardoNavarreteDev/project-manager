import dotenv from 'dotenv'

dotenv.config()

type EnvKey =
  | 'DATABASE_URL'
  | 'JWT_SECRET'
  | 'FRONTEND_URL'
  | 'SMTP_HOST'
  | 'SMTP_PORT'
  | 'SMTP_USER'
  | 'SMTP_PASS'

const requiredEnv: EnvKey[] = [
  'DATABASE_URL',
  'JWT_SECRET',
  'FRONTEND_URL',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS'
]

for (const key of requiredEnv) {
  if (!process.env[key]?.trim()) {
    throw new Error(`Falta la variable de entorno ${key}`)
  }
}

const smtpPort = Number(process.env.SMTP_PORT)
if (Number.isNaN(smtpPort)) {
  throw new Error('SMTP_PORT debe ser numérico')
}

const port = Number(process.env.PORT ?? 4000)
if (Number.isNaN(port)) {
  throw new Error('PORT debe ser numérico')
}

export const env = {
  PORT: port,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  FRONTEND_URL: process.env.FRONTEND_URL,
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: smtpPort,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS
}
