import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ErrorMessage from "../ErrorMessage";
import { TeamMemberForm } from "@/types/index";
import { findUserByEmail } from "@/api/TeamAPI";
import SearchResult from "./SearchResult";

export default function AddMemberForm() {
    const initialValues: TeamMemberForm = {
        email: ''
    }
    const params = useParams()
    const projectId = params.projectId!

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

    const mutation = useMutation({
        mutationFn: findUserByEmail
    })

    const handleSearchUser = async (formData: TeamMemberForm) => {
        const data = {projectId, formData}
        mutation.mutate(data)  
    }

    const resetData = () => {
        reset()
        mutation.reset()
    }

    return (
        <>

            <form
                className="form-stack mt-10"
                onSubmit={handleSubmit(handleSearchUser)}
                noValidate
            >

                <div className="form-field">
                    <label className="form-label" htmlFor="email">E-mail de Usuario</label>
                    <input
                        id="email"
                        type="text"
                        placeholder="E-mail del usuario a Agregar"
                        className="form-input"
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

                <input
                    type="submit"
                    className="button-primary w-full cursor-pointer"
                    value='Buscar Usuario'
                />
            </form>
                    <div className="mt-10">
                      {mutation.isPending && <p className="panel-surface py-6 text-center text-sm text-slate-500">Cargando...</p>}
                      {mutation.error && <p className="error-banner">{mutation.error.message}</p>}
                      {mutation.data && <SearchResult user={mutation.data} reset={resetData}/>}  
                    </div>
            
        </>
    )
}
