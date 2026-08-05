import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { RequestConfirmationCodeForm } from "../../types";
import ErrorMessage from "@/components/ErrorMessage";
import { toast } from "react-toastify";
import { requestConfirmationCode } from "@/api/AuthAPI";

export default function RegisterView() {
    const initialValues: RequestConfirmationCodeForm = {
        email: ''
    }

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues });

    const { mutate} = useMutation({
        mutationFn: requestConfirmationCode,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) =>{
            toast.success(data)
            reset()
        }
    })

    const handleRequestCode = (formData: RequestConfirmationCodeForm) => mutate(formData)

    return (
        <>
            <h1 className="auth-page-title">Pedir nuevo codigo</h1>
            <p className="auth-page-copy">
                Si el codigo anterior ya vencio, escribe tu correo y enviaremos uno nuevo para completar el acceso. <strong>Solo necesitas el email de registro.</strong>
            </p>

            <form
                onSubmit={handleSubmit(handleRequestCode)}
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
                    value='Enviar Código'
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
                    to='/auth/forgot-password'
                    className="auth-link"
                >
                    ¿Olvidaste tu contraseña? <strong>Restablecer</strong>
                </Link>
            </nav>
        </>
    )
}
