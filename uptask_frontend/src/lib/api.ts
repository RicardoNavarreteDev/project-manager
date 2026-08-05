import { AxiosError, isAxiosError } from 'axios'
import { ZodType } from 'zod'

type ValidationError = {
  msg: string
}

type ApiErrorResponse = {
  error?: string
  errors?: ValidationError[]
}

const defaultErrorMessage = 'Hubo un error al comunicarse con el servidor'

export function parseOrThrow<T>(schema: ZodType<T>, data: unknown, message = 'La respuesta del servidor no es válida') {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new Error(message)
  }

  return result.data
}

export function getApiErrorMessage(error: unknown) {
  if (isAxiosError<ApiErrorResponse>(error)) {
    if (error.response?.data?.error) {
      return error.response.data.error
    }

    const issue = error.response?.data?.errors?.[0]?.msg
    if (issue) {
      return issue
    }

    if (error.code === AxiosError.ERR_NETWORK) {
      return 'No fue posible conectar con el servidor'
    }
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return defaultErrorMessage
}

export function throwApiError(error: unknown): never {
  throw new Error(getApiErrorMessage(error))
}
