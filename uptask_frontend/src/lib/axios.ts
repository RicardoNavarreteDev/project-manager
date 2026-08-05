import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL

if (!baseURL) {
    throw new Error('Falta configurar VITE_API_URL')
}

const api = axios.create({
    baseURL
}) 

api.interceptors.request.use( config => {
    const token = localStorage.getItem('AUTH_TOKEN')
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.error
        const isAuthError = error.response?.status === 401 && (message === 'Token no válido' || message === 'No autorizado')

        if (isAuthError) {
            localStorage.removeItem('AUTH_TOKEN')
            window.dispatchEvent(new Event('auth:expired'))
        }

        return Promise.reject(error)
    }
)

export default api
