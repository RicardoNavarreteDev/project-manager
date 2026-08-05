import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { useMutation } from "@tanstack/react-query";
import { ConfirmToken } from "@/types/index";
import { toast } from "react-toastify";
import { confirmAccount } from "@/api/AuthAPI";

export default function ConfirmAccountView() {

    const [token, setToken] = useState<ConfirmToken['token']>("");
    const navigate = useNavigate()

    const { mutate } = useMutation({
        mutationFn: confirmAccount,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            navigate('/auth/login')
        }
    })

    const handleChange = (token : ConfirmToken['token']) => {
        setToken(token)
    }

    const handleComplete = (token : ConfirmToken['token']) => {
        mutate({token})    
    }

  return (
    <>
      <h1 className="auth-page-title">Confirmar cuenta</h1>
      <p className="auth-page-copy">
        Introduce el codigo de seis digitos que se envio a tu correo para activar el acceso del equipo. <strong>La cuenta queda lista en cuanto lo validas.</strong>
      </p>
      <form
        className="auth-form-panel"
      >
        <label className="auth-label block text-center">Codigo de 6 digitos</label>
        <div className="flex justify-center gap-2 sm:gap-4">
            <PinInput value={token} onChange={handleChange} onComplete={handleComplete}>
                <PinInputField className="auth-pin-field" />
                <PinInputField className="auth-pin-field" />
                <PinInputField className="auth-pin-field" />
                <PinInputField className="auth-pin-field" />
                <PinInputField className="auth-pin-field" />
                <PinInputField className="auth-pin-field" />
            </PinInput>
        </div>

      </form>

      <nav className="auth-links">
        <Link
          to='/auth/request-code'
          className="auth-link"
        >
          Solicitar un <strong>nuevo codigo</strong>
        </Link>
      </nav>

    </>
  )
}
