import NewPasswordToken from "@/components/auth/NewPasswordToken";
import NewPasswordForm from "@/components/auth/NewPasswordForm";
import { useState } from "react";
import { ConfirmToken } from "@/types/index";

export default function NewPasswordView() {

    const [token, setToken] = useState<ConfirmToken['token']>('')
    const [isValidToken, setIsValidToken] = useState(false)

  return (
    <>
      <h1 className="auth-page-title">Cambiar password</h1>
      <p className="auth-page-copy">
       Primero valida el codigo recibido por correo y despues define una nueva clave para volver a entrar. <strong>La actualizacion se aplica en cuanto confirmas.</strong>
      </p>

      {!isValidToken ? <NewPasswordToken token ={token} setToken={setToken} setIsValidToken={setIsValidToken}/> : <NewPasswordForm token={token} />}
    </>
  );
}
