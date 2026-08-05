import { Link } from 'react-router-dom';
import { PinInput, PinInputField } from '@chakra-ui/pin-input';
import { useMutation } from '@tanstack/react-query';
import { ConfirmToken } from '@/types/index';
import { validateToken } from '@/api/AuthAPI';
import { toast } from 'react-toastify';



type NewPasswordTokenProps = {
    token: ConfirmToken['token']
    setToken: React.Dispatch<React.SetStateAction<string>>
    setIsValidToken: React.Dispatch<React.SetStateAction<boolean>>
}

export default function NewPasswordToken({token, setToken, setIsValidToken} : NewPasswordTokenProps) {

    const {mutate} = useMutation({
        mutationFn: validateToken,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            setIsValidToken(true)
        }
    })

    const handleChange = (token:ConfirmToken['token']) => {
        setToken(token)
    }

    const handleComplete = (token:ConfirmToken['token']) => mutate({token})

    return (
        <>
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
                    to='/auth/forgot-password'
                    className="auth-link"
                >
                    Solicitar un <strong>nuevo codigo</strong>
                </Link>
            </nav>
        </>
    )
}
