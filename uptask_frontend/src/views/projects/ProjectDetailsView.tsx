import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query";
import { getFullProject} from "@/api/ProjectAPI";
import AddTaskModal from "@/components/tasks/AddTaskModal";
import TaskList from "@/components/tasks/TaskList";
import TaskModalDetails from "@/components/tasks/TaskModalDetails";
import { useAuth } from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import { useState } from "react";


export default function ProjectDetailsView() {
    const {data: user, isLoading: authLoading } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const params = useParams()
    const projectId = params.projectId!
    const [viewTaskId, setViewTaskId] = useState<string | null>(null)
    const { data, isLoading, isError } = useQuery({
        queryKey: ["project", projectId],
        queryFn: () => getFullProject(projectId),
        retry: false
      });

      if(isLoading || authLoading) return 'Cargando....'
      if(isError) return <Navigate to='/404'/>
      if(data && user) return (
        <>
            <section className="page-hero">
                <p className="page-eyebrow">proyecto activo</p>
                <h1 className="page-title">{data.projectName}</h1>
                <p className="page-copy">{data.description}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Cliente: {data.clientName}</p>

            {isManager(data.manager, user._id) && (
                <nav className="action-row">
                    <button
                        type="button"
                        className="button-primary cursor-pointer"
                        onClick={() => navigate(location.pathname + '?newTask=true')}
                    >Agregar Tarea</button>

                    <Link
                        to={'team'}
                        className="button-secondary"
                    >
                        Colaboradores
                    </Link>
                </nav> 
            )}
            </section>
            <TaskList
                tasks={data.tasks}
                onViewTask={setViewTaskId}
            />
            <AddTaskModal />
            <TaskModalDetails taskId={viewTaskId} onClose={() => setViewTaskId(null)} />
        </>
      )

      return <Navigate to='/404'/>
}
