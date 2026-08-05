import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { addChecklistItem, deleteChecklistItem, getTaskById, updateChecklistItem, updateStatus, updateTask } from '@/api/TaskAPI';
import { toast } from 'react-toastify';
import { formatDate } from '@/utils/utils';
import { statusTranslation } from '@/locales/es';
import { ChecklistItemFormData, Task, TaskFormData, TaskStatus } from '@/types/index';
import NotesPanel from '../notes/NotesPanel';
import { useForm } from 'react-hook-form';
import ErrorMessage from '../ErrorMessage';

type TaskModalDetailsProps = {
    taskId: string | null
    onClose: () => void
}

export default function TaskModalDetails({ taskId, onClose }: TaskModalDetailsProps) {
  
    const params = useParams()
    const projectId = params.projectId!
    const navigate = useNavigate()

    const show = taskId ? true : false
    const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskFormData>({
        defaultValues: {
            name: '',
            description: ''
        }
    })
    const checklistForm = useForm<ChecklistItemFormData>({
        defaultValues: {
            title: ''
        }
    })

    const { data, isError, error } = useQuery({
        queryKey: ['task', taskId],
        queryFn: () =>getTaskById({projectId, taskId: taskId!}),
        enabled: !!taskId,
        retry: false
    })

    const queryClient = useQueryClient()
    const refreshTask = () => {
        queryClient.invalidateQueries({queryKey: ['project', projectId]})
        queryClient.invalidateQueries({queryKey: ['task', taskId]})
    }

    useEffect(() => {
        if (data) {
            reset({
                name: data.name,
                description: data.description
            })
        }
    }, [data, reset])

    const { mutate: mutateTask, isPending: isSavingTask } = useMutation({
        mutationFn: updateTask,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (message) => {
            toast.success(message)
            refreshTask()
        }
    })

    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (data) =>{
            toast.success(data)
            refreshTask()
        }
    })

    const { mutate: createChecklistItem, isPending: isCreatingChecklistItem } = useMutation({
        mutationFn: addChecklistItem,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (message) => {
            toast.success(message)
            checklistForm.reset({ title: '' })
            refreshTask()
        }
    })

    const { mutate: mutateChecklistItem } = useMutation({
        mutationFn: updateChecklistItem,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {
            refreshTask()
        }
    })

    const { mutate: removeChecklistItem } = useMutation({
        mutationFn: deleteChecklistItem,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (message) => {
            toast.success(message)
            refreshTask()
        }
    })

    const checklistCompletedCount = data?.checklist.filter((item) => item.completed).length ?? 0

    const handleSaveTask = (formData: TaskFormData) => {
        if (!taskId) return
        mutateTask({ projectId, taskId, formData })
    }

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{
        if (!taskId) return
        const status = e.target.value as TaskStatus
        const data = {projectId, taskId, status}
        mutate(data)  
    }

    const handleAddChecklistItem = (formData: ChecklistItemFormData) => {
        if (!taskId) return
        createChecklistItem({ projectId, taskId, checklistFormData: formData })
    }
    
    useEffect(() => {
        if (isError) {
            toast.error(error.message, { toastId: 'error' });
            navigate(`/projects/${projectId}`);
        }
    }, [isError, error, navigate, projectId]);


    

    
   if(data) return (
     <>
       <Transition appear show={show} as={Fragment}>
         <Dialog
           as="div"
           className="relative z-10"
            onClose={onClose}
          >
                <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-300"
             enterFrom="opacity-0"
             enterTo="opacity-100"
             leave="ease-in duration-200"
             leaveFrom="opacity-100"
             leaveTo="opacity-0"
           >
             <div className="fixed inset-0 bg-black/60" />
           </Transition.Child>

           <div className="fixed inset-0 overflow-y-auto">
             <div className="flex min-h-full items-center justify-center p-4 text-center">
               <Transition.Child
                 as={Fragment}
                 enter="ease-out duration-300"
                 enterFrom="opacity-0 scale-95"
                 enterTo="opacity-100 scale-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                   <Dialog.Panel className="w-full max-w-6xl overflow-hidden rounded-[30px] border border-slate-900/10 bg-[rgba(246,249,252,0.98)] text-left shadow-[0_40px_120px_rgba(17,32,49,0.24)] backdrop-blur-xl">
                     <div className="grid gap-0 lg:grid-cols-[1.4fr_0.9fr]">
                       <section className="border-b border-slate-900/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                         <div className="flex items-start justify-between gap-4">
                           <div>
                             <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">tarjeta de tarea</p>
                             <p className="mt-2 text-sm text-slate-500">Creada: {formatDate(data.createdAt)}</p>
                             <p className="mt-1 text-sm text-slate-500">Actualizada: {formatDate(data.updatedAt)}</p>
                           </div>
                           <button
                             type="button"
                             className="rounded-full border border-slate-900/10 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                             onClick={onClose}
                           >
                             Cerrar
                           </button>
                         </div>

                         <form className="mt-6 space-y-6" onSubmit={handleSubmit(handleSaveTask)} noValidate>
                           <div className="form-field">
                             <label className="form-label" htmlFor="task-name">Titulo</label>
                             <input
                               id="task-name"
                               className="form-input text-lg font-extrabold"
                               {...register('name', { required: 'El nombre de la tarea es obligatorio' })}
                             />
                             {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                           </div>

                           <div className="form-field">
                             <label className="form-label" htmlFor="task-description">Descripcion</label>
                             <textarea
                               id="task-description"
                               className="form-input min-h-40"
                               {...register('description', { required: 'La descripción de la tarea es obligatoria' })}
                             />
                             {errors.description && <ErrorMessage>{errors.description.message}</ErrorMessage>}
                           </div>

                           <div className="flex flex-wrap items-center gap-3">
                             <button type="submit" className="button-primary cursor-pointer px-5" disabled={isSavingTask}>
                               {isSavingTask ? 'Guardando...' : 'Guardar cambios'}
                             </button>
                           </div>

                           <div className="form-field">
                             <label className="form-label">Estado actual</label>
                             <select className="form-input" defaultValue={data.status} onChange={handleChange}>
                               {Object.entries(statusTranslation).map(([key, value]) => (
                                 <option key={key} value={key}>{value}</option>
                               ))}
                             </select>
                           </div>
                         </form>

                         <section className="mt-10 rounded-[26px] border border-slate-900/10 bg-white/80 p-5 shadow-[0_12px_35px_rgba(17,32,49,0.05)]">
                           <div className="flex items-center justify-between gap-4">
                             <div>
                               <p className="section-title text-3xl">Checklist</p>
                               <p className="section-copy mt-1">{checklistCompletedCount} de {data.checklist.length} elementos completados.</p>
                             </div>
                             <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                               progreso
                             </span>
                           </div>

                           <form className="mt-5 flex flex-col gap-3 sm:flex-row" onSubmit={checklistForm.handleSubmit(handleAddChecklistItem)} noValidate>
                             <input
                               className="form-input"
                               placeholder="Agregar item al checklist"
                               {...checklistForm.register('title', { required: 'El titulo del checklist es obligatorio' })}
                             />
                             <button type="submit" className="button-secondary cursor-pointer whitespace-nowrap" disabled={isCreatingChecklistItem}>
                               {isCreatingChecklistItem ? 'Agregando...' : 'Agregar item'}
                             </button>
                           </form>
                           {checklistForm.formState.errors.title && (
                             <div className="mt-3">
                               <ErrorMessage>{checklistForm.formState.errors.title.message}</ErrorMessage>
                             </div>
                           )}

                           <div className="mt-5 space-y-3">
                             {data.checklist.length ? data.checklist.map((item) => (
                               <div key={item._id} className="flex items-center gap-3 rounded-[20px] border border-slate-900/10 bg-slate-50/80 px-4 py-3">
                                 <input
                                   type="checkbox"
                                   checked={item.completed}
                                   onChange={() => taskId && mutateChecklistItem({ projectId, taskId, checklistItemId: item._id, completed: !item.completed })}
                                   className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                                 />
                                 <span className={`flex-1 text-sm ${item.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{item.title}</span>
                                 <button
                                   type="button"
                                   className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c3f26]"
                                   onClick={() => taskId && removeChecklistItem({ projectId, taskId, checklistItemId: item._id })}
                                 >
                                   Eliminar
                                 </button>
                               </div>
                             )) : (
                               <p className="text-sm text-slate-500">Todavia no hay items en el checklist.</p>
                             )}
                           </div>
                         </section>
                       </section>

                       <aside className="bg-[rgba(255,255,255,0.7)] p-6 sm:p-8">
                         <div className="rounded-[26px] border border-slate-900/10 bg-white/80 p-5 shadow-[0_12px_35px_rgba(17,32,49,0.05)]">
                           <p className="section-title text-3xl">Comentarios</p>
                           <p className="section-copy mt-1">Usa este espacio para dejar contexto, acuerdos o seguimiento.</p>
                           <div className="mt-5">
                             <NotesPanel
                               notes={data.notes}
                               taskId={taskId!}
                             />
                           </div>
                         </div>

                          {data.completedBy.length ? (
                            <div className="mt-6 rounded-[26px] border border-slate-900/10 bg-white/80 p-5 shadow-[0_12px_35px_rgba(17,32,49,0.05)]">
                              <p className="section-title text-3xl">Actividad</p>
                              <div className="mt-4 space-y-3">
                                {data.completedBy.slice(-3).reverse().map((activityLog: Task['completedBy'][number]) => (
                                  <div key={activityLog._id} className="rounded-[20px] border border-slate-900/10 bg-slate-50/80 px-4 py-3 text-sm text-slate-600">
                                    <span className="font-semibold text-slate-900">{statusTranslation[activityLog.status]}</span>{' '}
                                    por {activityLog.user.name}
                                 </div>
                               ))}
                             </div>
                           </div>
                         ) : null}
                       </aside>
                     </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
           
         </Dialog>
       </Transition>
     </>
    );

   return null
}
