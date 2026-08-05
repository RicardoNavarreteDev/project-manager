import ProjectForm from "@/components/projects/ProjectForm";
import { Project, ProjectFormData } from "@/types/index";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/api/ProjectAPI";
import { toast } from "react-toastify";


type EditProjectFormProps = {
    data: ProjectFormData
    projectId: Project['_id']
    inModal?: boolean
    onClose?: () => void
}

export default function EditProjectForm({data, projectId, inModal = false, onClose} : EditProjectFormProps) {

    const navigate = useNavigate()
    const {register, handleSubmit, formState:{errors}} = useForm({defaultValues:  {
        projectName: data.projectName,
        clientName: data.clientName,
        description: data.description
    } })

    const handleForm = (formData: ProjectFormData) =>{
        const data = {
            formData,
            projectId
        }
        mutate(data)
    }

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateProject,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) =>{
            queryClient.invalidateQueries({queryKey: ['projects']})
            queryClient.invalidateQueries({queryKey: ['project', projectId]})
            queryClient.invalidateQueries({queryKey: ["editProject", projectId]})
            toast.success(data)
            if (inModal && onClose) {
                onClose()
                return
            }
            navigate('/')
        }
    })

    return (
        <>
            <div className={inModal ? '' : 'page-shell'}>
                {inModal ? (
                    <div className="modal-panel">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="page-eyebrow">ajuste de proyecto</p>
                                <h2 className="modal-title mt-3">Editar proyecto</h2>
                                <p className="modal-copy">Corrige el planteamiento del proyecto sin perder el historial del trabajo ya coordinado.</p>
                            </div>
                            <button
                                type="button"
                                className="button-secondary"
                                onClick={onClose}
                            >Cerrar</button>
                        </div>

                        <form
                            className="form-stack mt-8"
                            onSubmit={handleSubmit(handleForm)}
                            noValidate
                        >
                            <ProjectForm
                                register = {register}
                                errors = {errors}
                            />

                            <input 
                                type="submit" 
                                value='Guardar cambios'
                                className="button-primary w-full cursor-pointer"  
                            />
                        </form>
                    </div>
                ) : (
                    <>
                        <section className="page-hero">
                            <p className="page-eyebrow">ajuste de proyecto</p>
                            <h1 className="page-title">Editar proyecto</h1>
                            <p className="page-copy">Corrige el planteamiento del proyecto sin perder el historial del trabajo ya coordinado.</p>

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
                                value='Guardar cambios'
                                className="button-primary w-full cursor-pointer"  
                            />
                        </form>
                    </>
                )}
            </div>
        </>
    )
}
