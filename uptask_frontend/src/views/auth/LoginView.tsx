import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { UserLoginForm } from "@/types/index";
import ErrorMessage from "@/components/ErrorMessage";
import { authenticateUser } from "@/api/AuthAPI";
import { toast } from "react-toastify";


export default function LoginView() {

  const initialValues: UserLoginForm = {
    email: '',
    password: '',
  }
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const navigate = useNavigate()

  const {mutate} = useMutation({
    mutationFn: authenticateUser,
    onError: (error) =>{
      toast.error(error.message)
    },
    onSuccess: () =>{
      navigate('/')
    }
  })

  const handleLogin = (formData: UserLoginForm) => mutate(formData)

  return (
    <>
        <h1 className="auth-page-title">Iniciar sesion</h1>
        <p className="auth-page-copy">
            Entra a tu espacio de trabajo para revisar responsables, avances y siguientes entregas desde un solo lugar. <strong>Empieza con tu acceso del equipo.</strong>
        </p>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="auth-form-panel"
        noValidate
      >
        <div className="auth-field-group">
          <label className="auth-label">Email</label>

          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="auth-input"
            {...register("email", {
              required: "El Email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && (
            <ErrorMessage>{errors.email.message}</ErrorMessage>
          )}
        </div>

        <div className="auth-field-group">
          <label className="auth-label">Password</label>

          <input
            type="password"
            placeholder="Password de Registro"
            className="auth-input"
            {...register("password", {
              required: "El Password es obligatorio",
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          value='Iniciar Sesión'
          className="auth-submit cursor-pointer"
        />
      </form>

      <nav className="auth-links">
          <Link 
          to={'/auth/register'}
          className="auth-link"
          >¿No tienes cuenta? <strong>Crear una</strong></Link>

          <Link 
          to={'/auth/forgot-password'}
          className="auth-link"
          >¿Olvidaste tu contraseña? <strong>Restablecer</strong></Link>
      </nav>
    </>
  )
}
