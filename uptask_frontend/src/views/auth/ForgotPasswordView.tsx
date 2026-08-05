import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ForgotPasswordForm } from "../../types";
import ErrorMessage from "@/components/ErrorMessage";
import { forgotPassword } from "@/api/AuthAPI";
import { toast } from "react-toastify";

export default function ForgotPasswordView() {
  const initialValues: ForgotPasswordForm = {
    email: ''
  }
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues });
  
  const { mutate } = useMutation({
    mutationFn: forgotPassword,
    onError: (error) => {
        toast.error(error.message)
    },
    onSuccess: (data) => {
        toast.success(data)
        reset()
    }
  })

  const handleForgotPassword = (formData: ForgotPasswordForm) => mutate(formData)


  return (
    <>
    <h1 className="auth-page-title">Restablecer password</h1>
    <p className="auth-page-copy">
        Escribe el correo de tu cuenta para recibir instrucciones claras y volver a entrar al espacio de trabajo. <strong>El mensaje llega a ese email.</strong>
    </p>
      <form
        onSubmit={handleSubmit(handleForgotPassword)}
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

        <input
          type="submit"
          value='Enviar Instrucciones'
          className="auth-submit cursor-pointer"
        />
      </form>

      <nav className="auth-links">
        <Link
          to='/auth/login'
          className="auth-link"
        >
          ¿Ya tienes cuenta? <strong>Iniciar sesion</strong>
        </Link>

        <Link
          to='/auth/register'
          className="auth-link"
        >
          ¿No tienes cuenta? <strong>Crea una</strong>
        </Link>
      </nav>
    </>
  )
}
