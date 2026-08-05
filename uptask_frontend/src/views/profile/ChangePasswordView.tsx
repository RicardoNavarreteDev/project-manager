import { useForm } from "react-hook-form"
import ErrorMessage from "@/components/ErrorMessage"
import { updateCurrentUserPasswordForm } from "@/types/index";
import { useMutation } from "@tanstack/react-query";
import { changePassword } from "@/api/ProfileAPI";
import { toast } from "react-toastify";

export default function ChangePasswordView() {
  const initialValues : updateCurrentUserPasswordForm = {
    current_password: '',
    password: '',
    password_confirmation: ''
  }

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

  const { mutate } = useMutation({
    mutationFn: changePassword,
    onError: (error) => toast.error(error.message),
    onSuccess: (data) => {
      toast.success(data)
      reset(initialValues)
    }
  })

  const password = watch('password');

  const handleChangePassword = (formData : updateCurrentUserPasswordForm) => mutate(formData)

  return (
    <>
      <div className="page-shell">

        <section className="page-hero">
          <p className="page-eyebrow">seguridad</p>
          <h1 className="page-title">Cambiar password</h1>
          <p className="page-copy">Actualiza tu clave actual y deja la cuenta lista para seguir trabajando sin interrupciones.</p>
        </section>

        <form
          onSubmit={handleSubmit(handleChangePassword)}
          className="form-panel form-stack"
          noValidate
        >
          <div className="form-field">
            <label className="form-label" htmlFor="current_password">Password Actual</label>
            <input
              id="current_password"
              type="password"
              placeholder="Password Actual"
              className="form-input"
              {...register("current_password", {
                required: "El password actual es obligatorio",
              })}
            />
            {errors.current_password && (
              <ErrorMessage>{errors.current_password.message}</ErrorMessage>
            )}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="password">Nuevo Password</label>
            <input
              id="password"
              type="password"
              placeholder="Nuevo Password"
              className="form-input"
              {...register("password", {
                required: "El Nuevo Password es obligatorio",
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
          <div className="form-field">
            <label htmlFor="password_confirmation" className="form-label">Repetir Password</label>

            <input
              id="password_confirmation"
              type="password"
              placeholder="Repetir Password"
              className="form-input"
              {...register("password_confirmation", {
                required: "Este campo es obligatorio",
                validate: value => value === password || 'Los Passwords no son iguales'
              })}
            />
            {errors.password_confirmation && (
              <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
            )}
          </div>

          <input
            type="submit"
            value='Cambiar Password'
            className="button-primary w-full cursor-pointer"
          />
        </form>
      </div>
    </>
  )
}
