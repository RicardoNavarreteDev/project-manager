import { NoteFormData } from "@/types/index"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteApi"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"

type AddNoteFormProps = {
    taskId: string
}

export default function AddNoteForm({ taskId }: AddNoteFormProps) {

    const params = useParams()
    const projectId = params.projectId!
    const initialValues : NoteFormData = {
        content: ''
    }

    const { register, handleSubmit, reset, formState: {errors} } = useForm({defaultValues: initialValues})

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: createNote,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({queryKey: ['task', taskId]})
        }
    })

    const handleAddNote = (formData: NoteFormData) => {
       mutate({projectId, taskId, formData})
       reset()
    }

  return (
    <form
        onSubmit={handleSubmit(handleAddNote)}
        className="form-stack"
        noValidate
    >
        <div className="form-field">
            <label className="form-label" htmlFor="content">Comentarios</label>
            <input 
                id="content"
                type="text"
                placeholder="Escribe un comentario"
                className="form-input"
                {...register('content', {
                    required: 'El contenido de la nota es obligatorio'
                })}
            />
            {errors.content && (
                <ErrorMessage>{errors.content?.message}</ErrorMessage>
            )}
        </div>
        <input  
            type="submit"
            value='Agregar comentario'
            className="button-primary w-full cursor-pointer"
        />
    </form>
  )
}
