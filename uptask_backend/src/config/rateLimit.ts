import rateLimit from 'express-rate-limit'

const rateLimitMessage = { error: 'Demasiadas solicitudes, intenta nuevamente en unos minutos' }

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitMessage
})

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitMessage
})
