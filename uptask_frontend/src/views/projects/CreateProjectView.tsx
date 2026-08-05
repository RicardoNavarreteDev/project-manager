import { Link, useNavigate } from "react-router-dom"
import {useForm} from 'react-hook-form'
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"
import ProjectForm from "@/components/projects/ProjectForm"
import { ProjectFormData } from "@/types/index"
import { createProject } from "@/api/ProjectAPI"




export default function CreateProjectView() {
    const navigate = useNavigate()
    const initialValues: ProjectFormData = {
        projectName: "",
        clientName: "",
        description: ""
    }
    const {register, handleSubmit, formState:{errors}} = useForm({defaultValues: initialValues})

    const {mutate} = useMutation({
        mutationFn: createProject,
        onError: (error) =>{
            toast.error(error.message);
        },
        onSuccess:(data) =>{
            toast.success(data)
        navigate('/')
        }
    })

    const handleForm = (formData : ProjectFormData) => mutate(formData)

    return (
        <>
            <div className="page-shell">
                <section className="page-hero">
                    <p className="page-eyebrow">nuevo frente</p>
                    <h1 className="page-title">Crear proyecto</h1>
                    <p className="page-copy">Define el nombre, el cliente y el contexto inicial para abrir un proyecto con una base clara desde el primer dia.</p>

                <nav className="action-row">
                    <Link
                        className="button-secondary"
                        to='/'
                    >Volver a Proyectos</Link>
                </nav>
                </section>
                
                <form
                    className="form-panel form-stack"
                    onSubmit={handleSubmit(handleForm)}
                    noValidate
                >

                    <ProjectForm
                        register = {register}
                        errors = {errors}
                    />

                    <input 
                        type="submit" 
                        value='Crear Proyecto'
                        className="button-primary w-full cursor-pointer"  
                    />
                </form>
            </div>
        </>
    )
}
