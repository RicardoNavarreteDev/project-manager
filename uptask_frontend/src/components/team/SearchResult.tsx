import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TeamMember } from "@/types/index";
import { addUserToProject } from "@/api/TeamAPI";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";


type SearchResultProps = {
    user: TeamMember
    reset: () => void
}

export default function SearchResult({ user, reset }: SearchResultProps) {

    const navigate = useNavigate()
    const params = useParams()
    const projectId = params.projectId!

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: addUserToProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            reset()
            navigate(location.pathname, {replace: true})
            queryClient.invalidateQueries({queryKey: ['projectTeam', projectId]})
        }
    })

    const handleAddUserToProject = () => {
        const data = {
            projectId,
            id: user._id
        }
        mutate(data)
    }

  return (
    <>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Resultado</p>
        <div className="mt-3 flex flex-col gap-4 rounded-[24px] border border-slate-900/10 bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-extrabold text-slate-900">{user.name}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">{user.email}</p>
            </div>
            <button
            className="button-secondary cursor-pointer"
            onClick={handleAddUserToProject}
            >Agregar al proyecto</button>
        </div>
    </>
  )
}
