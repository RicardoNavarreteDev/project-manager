import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { Project, TaskProject, TaskStatus } from "@/types/index"
import TaskCard from "./TaskCard"
import { statusTranslation } from "@/locales/es"
import DropTask from "./DropTask"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateStatus } from "@/api/TaskAPI"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"

type TaskListProps = {
    tasks: TaskProject[]
    onViewTask: (taskId: string) => void
}

type GroupedTasks = {
    [key:string]: TaskProject[]
}

const initialStatusGroups : GroupedTasks = {
    pending: [],
    onHold: [],
    inProgress: [],
    underReview: [],
    completed: [],
}

const statusStyles : {[key:string] : string} = {
    pending: 'border-[rgba(148,163,184,0.18)] bg-[rgba(255,255,255,0.84)] text-slate-700',
    onHold: 'border-[rgba(182,90,60,0.20)] bg-[rgba(182,90,60,0.08)] text-[#8c3f26]',
    inProgress: 'border-[rgba(47,127,121,0.22)] bg-[rgba(47,127,121,0.08)] text-[#245f5b]',
    underReview: 'border-[rgba(199,139,59,0.22)] bg-[rgba(199,139,59,0.10)] text-[#8c5a18]',
    completed: 'border-[rgba(64,154,113,0.22)] bg-[rgba(64,154,113,0.08)] text-[#2d6a4f]',
}



export default function TaskList({tasks, onViewTask} : TaskListProps) {

    const params = useParams()
    const projectId = params.projectId!
    const queryClient = useQueryClient()
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8
            }
        })
    )

    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) =>{
            toast.success(data)
            queryClient. invalidateQueries({queryKey: ['project', projectId]})
        }
    })

    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialStatusGroups);

    const handleDragEnd = (e: DragEndEvent) =>{
        const { over, active } = e

        if(over && over.id){
            const taskId = active.id.toString()
            const status = over.id as TaskStatus
            mutate({projectId, taskId, status})

            queryClient.setQueryData(["project", projectId], (prevData: Project) =>{
                const updatedTasks = prevData.tasks.map((task) => {
                    if(task._id === taskId){
                        return {
                            ...task,
                            status
                        }
                    }
                    return task
                })
                return {
                    ...prevData,
                    tasks: updatedTasks
                }
            })
        }
    }
    
  return (
    <>
        <div className="mt-8">
        <h2 className="section-title">Tareas</h2>
        <p className="section-copy">Arrastra tareas entre estados para reflejar el momento real del trabajo.</p>
        <div className='mt-8 flex gap-5 overflow-x-scroll pb-20 2xl:overflow-auto'>
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            {Object.entries(groupedTasks).map(([status, tasks]) => (
                <div key={status} className='min-w-[300px] rounded-[24px] border border-slate-900/10 bg-[rgba(246,249,252,0.88)] p-3 shadow-[0_16px_40px_rgba(17,32,49,0.08)] 2xl:min-w-0 2xl:w-1/5'>
                    <h3 
                    className={`rounded-[18px] border px-4 py-3 text-sm font-extrabold uppercase tracking-[0.12em] shadow-[0_10px_24px_rgba(17,32,49,0.06)] ${statusStyles[status]}`}
                    >{statusTranslation[status]}</h3>

                    <DropTask status={status}>
                      <ul className='space-y-3'>
                          {tasks.length === 0 ? (
                              <li className="rounded-[18px] border border-dashed border-slate-900/12 bg-white/60 py-8 text-center text-sm text-slate-500">No hay tareas</li>
                          ) : (
                              tasks.map(task => <TaskCard key={task._id} task={task} onViewTask={onViewTask} />)
                          )}
                      </ul>
                    </DropTask>
                </div>
            ))}
        </DndContext>
        </div>
        </div>
    </>
  )
}
