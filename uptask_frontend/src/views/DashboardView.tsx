import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@/api/ProjectAPI";
import { useAuth } from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import DeleteProjectModal from "@/components/projects/DeleteProjectModal";
import EditProjectModal from "@/components/projects/EditProjectModal";

export default function DashboardView() {

  const location = useLocation()
  const navigate = useNavigate()

  const {data: user, isLoading: authLoading } = useAuth()
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects
  });

  const managedProjects = data?.filter((project) => isManager(project.manager, user?._id ?? '')).length ?? 0
  const memberProjects = (data?.length ?? 0) - managedProjects




  if (isLoading || authLoading) return "Cargando...";
  if (isError) return <p className="mt-10 text-center text-red-600">No fue posible cargar los proyectos.</p>

  if (data && user)
    return (
      <>
        <section className="rounded-[36px] border border-slate-900/10 bg-[rgba(246,249,252,0.82)] px-6 py-8 shadow-[0_24px_70px_rgba(17,32,49,0.07)] backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">panel principal</p>
              <h1 className="mt-4 font-[Teko] text-6xl uppercase leading-[0.88] tracking-[0.04em] text-slate-900 sm:text-7xl">
                Mis proyectos
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Revisa el estado de cada proyecto, entra al detalle y abre nuevos frentes de trabajo sin perder contexto.
              </p>
            </div>

            <nav>
          <Link
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-lg shadow-slate-900/10 transition-transform hover:-translate-y-0.5 hover:bg-slate-800"
            to="/projects/create"
          >
            Nuevo Proyecto
          </Link>
            </nav>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-[28px] border border-slate-900/10 bg-white/70 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">total</p>
              <p className="mt-4 text-4xl font-extrabold text-slate-900">{data.length}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Proyectos visibles en tu espacio de trabajo.</p>
            </article>
            <article className="rounded-[28px] border border-slate-900/10 bg-[rgba(47,127,121,0.08)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">lideras</p>
              <p className="mt-4 text-4xl font-extrabold text-slate-900">{managedProjects}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Frentes donde defines alcance, equipo y decision final.</p>
            </article>
            <article className="rounded-[28px] border border-slate-900/10 bg-[rgba(199,139,59,0.12)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">colaboras</p>
              <p className="mt-4 text-4xl font-extrabold text-slate-900">{memberProjects}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Proyectos donde aportas trabajo junto al resto del equipo.</p>
            </article>
          </div>
        </section>

        {data.length ? (
          <ul
            role="list"
            className="mt-8 space-y-4"
          >
            {data.map((project) => (
              <li
                key={project._id}
                className="rounded-[30px] border border-slate-900/10 bg-[rgba(255,255,255,0.82)] px-5 py-6 shadow-[0_20px_60px_rgba(17,32,49,0.06)] backdrop-blur-xl sm:px-6"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-auto space-y-3">
                    <div className="mb-1">
                     { isManager(project.manager, user._id) ?
                      <p className="inline-flex rounded-full border border-[rgba(199,139,59,0.36)] bg-[rgba(199,139,59,0.14)] px-4 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8c5a18]">Manager</p> :
                      <p className="inline-flex rounded-full border border-[rgba(47,127,121,0.34)] bg-[rgba(47,127,121,0.10)] px-4 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#245f5b]">Miembro del equipo</p>
                     }
                    </div>
                    <Link
                      to={`projects/${project._id}`}
                      className="block max-w-3xl text-3xl font-extrabold text-slate-900 transition-colors hover:text-teal-800 sm:text-4xl"
                    >
                      {project.projectName}
                    </Link>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                      Cliente: {project.clientName}
                    </p>
                    <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-start gap-x-6">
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
                            <Link
                              to={`/projects/${project._id}`}
                              className="block px-4 py-2 text-sm font-semibold leading-6 text-slate-900 hover:bg-slate-100"
                            >
                              Ver Proyecto
                            </Link>
                          </Menu.Item>
                          { isManager(project.manager, user._id) && (
                            <>
                              <Menu.Item>
                                <button
                                  type="button"
                                  className="block w-full px-4 py-2 text-left text-sm font-semibold leading-6 text-slate-900 hover:bg-slate-100"
                                  onClick={() => navigate(location.pathname + `?editProject=${project._id}`)}
                                >
                                  Editar Proyecto
                                </button>
                              </Menu.Item>
                              <Menu.Item>
                                <button
                                  type="button"
                                  className="block w-full px-4 py-2 text-left text-sm font-semibold leading-6 text-[#8c3f26] hover:bg-[rgba(182,90,60,0.08)]"
                                  onClick={() => navigate(location.pathname + `?deleteProject=${project._id}`)}
                                >
                                  Eliminar Proyecto
                                </button>
                              </Menu.Item>
                            </>
                          )}
                        </Menu.Items>
                      </Transition>
                    </Menu>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <section className="mt-8 rounded-[32px] border border-dashed border-slate-900/20 bg-white/60 px-6 py-16 text-center shadow-[0_20px_60px_rgba(17,32,49,0.05)]">
            <p className="font-[Teko] text-4xl uppercase tracking-[0.04em] text-slate-900 sm:text-5xl">
              No hay proyectos todavia
            </p>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-600">
              Crea el primero para empezar a ordenar objetivos, equipo y fechas de entrega en un mismo flujo.
            </p>
            <Link to="/projects/create" className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white hover:bg-slate-800">
              Crear proyecto
            </Link>
          </section>
        )}

        <DeleteProjectModal/>
        <EditProjectModal/>
      </>
    );

  return <p className="mt-10 text-center text-red-600">No fue posible cargar los proyectos.</p>
}
