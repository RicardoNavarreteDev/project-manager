import { Link, Outlet, Navigate } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
import Logo from "@/components/Logo"
import { NavMenu } from "@/components/NavMenu"
import { useAuth } from "@/hooks/useAuth"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"

export default function AppLayout() {

  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data, isError, isLoading } = useAuth()

  useEffect(() => {
    const handleExpiredSession = () => {
      queryClient.removeQueries({ queryKey: ['user'] })
      navigate('/auth/login')
    }

    window.addEventListener('auth:expired', handleExpiredSession)
    return () => window.removeEventListener('auth:expired', handleExpiredSession)
  }, [navigate, queryClient])

  if(isLoading) return 'Cargando...'
  if(isError) {
    return <Navigate to='/auth/login'/>
  }


  if(data) return (
    <>
        <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8 isolate">
          <header className="relative z-50 mx-auto max-w-screen-2xl rounded-[32px] border border-slate-900/10 bg-[rgba(246,249,252,0.82)] px-5 py-5 shadow-[0_20px_60px_rgba(17,32,49,0.07)] backdrop-blur-xl sm:px-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-center justify-between gap-4">
                    <Link to={'/'}>
                      <Logo/>
                    </Link>
                    <p className="hidden max-w-sm text-sm leading-6 text-slate-500 lg:block">
                      Controla proyectos, equipo y entregas desde una vista clara y compartida.
                    </p>
                  </div>

                  <NavMenu
                    name={data.name}
                    avatar={data.avatar}
                  />
              </div>
          </header>

          <main className="relative z-0 mx-auto max-w-screen-2xl py-8">
              <Outlet/>
          </main>

          <footer className="mx-auto max-w-screen-2xl pb-4">
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                  CoreWorkx {new Date().getFullYear()} · panel de trabajo para equipos
              </p>
          </footer>
        </div>

        <ToastContainer
        pauseOnHover={false}
        pauseOnFocusLoss={false}
        />
        
    </>
  )

  return <Navigate to='/auth/login'/>
}
