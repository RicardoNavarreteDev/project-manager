import { deleteNote } from "@/api/NoteApi"
import { useAuth } from "@/hooks/useAuth"
import { Note } from "@/types/index"
import { formatDate } from "@/utils/utils"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useMemo } from "react"
import { useParams } from "react-router-dom"
import { toast } from "react-toastify"

type NoteDetailProps = {
    note: Note
    taskId: string
}
export default function NoteDetail({note, taskId} : NoteDetailProps) {

    const { data, isLoading } = useAuth()
    const canDelete = useMemo(() => data?._id === note.createdBy._id,[data, note.createdBy._id])
    const params = useParams()

    const projectId = params.projectId!

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: deleteNote,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({queryKey: ['task', taskId]})
        }
    })

    if (isLoading) return "Cargando....";

    return (
        <div className="rounded-[22px] border border-slate-900/10 bg-white/70 p-4 flex justify-between items-center gap-4">
            <div>
                <p className="text-sm leading-7 text-slate-700">
                    {note.content} por: <span className="font-bold">{note.createdBy.name}</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    {formatDate(note.createdAt)}
                </p>
            </div>
            {canDelete && (
                <button
                type="button"
                className="button-secondary cursor-pointer"
                onClick={() => mutate({projectId, taskId, noteId:note._id})}
                >Eliminar</button>
            )}
            

        </div>
    )
}
