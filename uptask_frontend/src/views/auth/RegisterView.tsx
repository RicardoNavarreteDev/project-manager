import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { UserRegistrationForm } from "@/types/index";
import ErrorMessage from "@/components/ErrorMessage";
import { createAccount } from "@/api/AuthAPI";
import { toast } from "react-toastify";


export default function RegisterView() {
  
  const initialValues: UserRegistrationForm = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  }

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<UserRegistrationForm>({ defaultValues: initialValues });

  const { mutate } = useMutation({
    mutationFn: createAccount,
    onError: (error) =>{
        toast.error(error.message)
    },
    onSuccess: (data) =>{
        toast.success(data)
        reset()
    }
  })

  const password = watch('password');

  const handleRegister = (formData: UserRegistrationForm) => mutate(formData)


  return (
    <>
      <h1 className="auth-page-title">Crear cuenta</h1>
      <p className="auth-page-copy">
        Abre un espacio de trabajo para coordinar proyectos, equipo y entregas con una estructura clara desde el primer dia. <strong>Usa datos reales del equipo.</strong>
      </p>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="auth-form-panel"
        noValidate
      >
        <div className="auth-field-group">
          <label className="auth-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="auth-input"
            {...register("email", {
              required: "El Email de registro es obligatorio",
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
          <label className="auth-label">Nombre</label>
          <input
            type="name"
            placeholder="Nombre de Registro"
            className="auth-input"
            {...register("name", {
              required: "El Nombre de usuario es obligatorio",
            })}
          />
          {errors.name && (
            <ErrorMessage>{errors.name.message}</ErrorMessage>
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
              minLength: {
                value: 8,
                message: 'El Password debe ser mínimo de 8 caracteres'
              }
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <div className="auth-field-group">
          <label className="auth-label">Repetir Password</label>

          <input
            id="password_confirmation"
            type="password"
            placeholder="Repite Password de Registro"
            className="auth-input"
            {...register("password_confirmation", {
              required: "Repetir Password es obligatorio",
              validate: value => value === password || 'Los Passwords no son iguales'
            })}
          />

          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          value='Registrarme'
          className="auth-submit cursor-pointer"
        />
      </form>
      <nav className="auth-links">
          <Link 
          to={'/auth/login'}
          className="auth-link"
          >¿Ya tienes cuenta? <strong>Iniciar sesion</strong></Link>
          <Link 
          to={'/auth/forgot-password'}
          className="auth-link"
          >¿Olvidaste tu contraseña? <strong>Restablecer</strong></Link>
      </nav>
    </>
  )
}
