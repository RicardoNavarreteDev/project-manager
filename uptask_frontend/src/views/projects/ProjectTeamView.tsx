import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AddMemberModal from "@/components/team/AddMemberModal";
import { getProjectTeam, removeUserFromProject } from "@/api/TeamAPI";
import { TeamMember } from "@/types/index";
import { toast } from "react-toastify";



export default function ProjectTeamView() {

  const navigate = useNavigate();
  const params = useParams()
  const projectId = params.projectId!

  const { data, isLoading, isError} = useQuery({
    queryKey: ['projectTeam', projectId],
    queryFn: () => getProjectTeam(projectId),
    retry: false
  })
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: removeUserFromProject,
    onError: (error) => {
        toast.error(error.message)
    },
    onSuccess: (data) => {
        toast.success(data)
        queryClient.invalidateQueries({queryKey: ['projectTeam', projectId]})
    }
  })

  if(isLoading) return 'Cargando...'
  if(isError) return <Navigate to={'/404'}/>
  if(data) return (
    <>
      <section className="page-hero">
        <p className="page-eyebrow">equipo del proyecto</p>
        <h1 className="page-title">Administrar equipo</h1>
        <p className="page-copy">Incorpora colaboradores y ajusta quienes participan en este proyecto sin salir del contexto del trabajo.</p>

      <nav className="action-row">
          <button
              type="button"
              className="button-primary cursor-pointer"
              onClick={() => navigate(location.pathname + '?addMember=true')}
          >Agregar Colaborador</button>

          <Link
              to={`/projects/${projectId}`}
              className="button-secondary"
          >
              Volver a proyecto
          </Link>
      </nav>
      </section>

      <div className="mt-8">
      <h2 className="section-title">Miembros actuales</h2>
      <p className="section-copy">Lista de personas con acceso a este proyecto.</p>
            {data.length ? (
                <ul role="list" className="mt-8 space-y-4">
                    {data?.map((member: TeamMember) => (
                        <li key={member._id} className="detail-list-card">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                                <div className="min-w-0 flex-auto space-y-2">
                                    <p className="text-2xl font-extrabold text-slate-900">
                                        {member.name}
                                    </p>
                                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                                       {member.email}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-x-6">
                                    <Menu as="div" className="relative flex-none">
                                        <Menu.Button className="-m-2.5 block rounded-full border border-slate-900/10 bg-slate-50 p-2.5 text-slate-500 hover:border-slate-900/20 hover:text-slate-900">
                                                <span className="sr-only">opciones</span>
                                                <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9" aria-hidden="true">
                                                    <circle cx="12" cy="5" r="1.8" />
                                                    <circle cx="12" cy="12" r="1.8" />
                                                    <circle cx="12" cy="19" r="1.8" />
                                                </svg>
                                        </Menu.Button>
                                        <Transition
                                            as={Fragment}
                                            enter="transition ease-out duration-100"
                                            enterFrom="transform opacity-0 scale-95"
                                            enterTo="transform opacity-100 scale-100"
                                            leave="transition ease-in duration-75"
                                            leaveFrom="transform opacity-100 scale-100"
                                            leaveTo="transform opacity-0 scale-95"
                                        >
                                            <Menu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-[24px] border border-slate-900/10 bg-[rgba(255,255,255,0.96)] py-2 shadow-[0_20px_50px_rgba(17,32,49,0.14)] ring-1 ring-slate-900/5 focus:outline-none">
                                                <Menu.Item>
                                                    <button
                                                        type='button'
                                                        className='block w-full px-4 py-2 text-left text-sm font-semibold leading-6 text-[#8c3f26] hover:bg-[rgba(182,90,60,0.08)]'
                                                        onClick={() => mutate({projectId, userId: member._id})}
                                                    >
                                                        Eliminar del Proyecto
                                                    </button>
                                                </Menu.Item>
                                            </Menu.Items>
                                        </Transition>
                                    </Menu>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <section className='panel-surface mt-8 text-center'>No hay miembros en este equipo</section>
            )}
      </div>

      <AddMemberModal/>
    </>
  )

  return <Navigate to={'/404'}/>
}
