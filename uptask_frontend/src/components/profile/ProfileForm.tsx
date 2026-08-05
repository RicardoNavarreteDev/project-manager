import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { User, UserProfileForm } from "@/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "@/api/ProfileAPI"
import { toast } from "react-toastify"
import { avatarOptions, getAvatarOption } from "@/utils/avatars"

type ProfileFormProps = {
    data: User
}

export default function ProfileForm({ data } : ProfileFormProps) {
    const initialValues: UserProfileForm = {
        name: data.name,
        email: data.email,
        avatar: data.avatar ?? ''
    }

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<UserProfileForm>({ defaultValues: initialValues })

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateProfile,
        onError: (error) =>{
            toast.error(error.message)
        },
        onSuccess: (message, variables) =>{
            toast.success(message)
            queryClient.setQueryData(['user'], (previousData: User | undefined) => {
                if (!previousData) return previousData

                return {
                    ...previousData,
                    ...variables
                }
            })
            queryClient.invalidateQueries({queryKey: ['user']})
        }
    })

    const handleEditProfile = (formData: UserProfileForm) => mutate(formData)

    const handleAvatarChange = (avatarId: string) => {
        setValue('avatar', avatarId, { shouldDirty: true, shouldValidate: true })
    }

    const selectedAvatar = watch('avatar')
    const currentAvatar = selectedAvatar ? getAvatarOption(selectedAvatar) : null

    return (
        <>
            <div className="page-shell">
                <section className="page-hero">
                    <p className="page-eyebrow">perfil</p>
                    <h1 className="page-title">Mi perfil</h1>
                    <p className="page-copy">Actualiza los datos con los que el equipo te identifica dentro del espacio de trabajo y elige un avatar para reconocer tu cuenta de un vistazo.</p>
                </section>

                <form
                    onSubmit={handleSubmit(handleEditProfile)}
                    className="form-panel form-stack"
                    noValidate
                >
                    <input type="hidden" {...register("avatar", {
                        required: 'Selecciona el icono'
                    })} />

                    <section className="rounded-[28px] border border-slate-900/10 bg-white/70 p-5 shadow-[0_18px_50px_rgba(17,32,49,0.04)]">
                        <div className="flex flex-col gap-4 border-b border-slate-900/10 pb-4 sm:flex-row sm:items-center">
                            <div className={`grid h-20 w-20 place-content-center rounded-[26px] ${currentAvatar ? `bg-gradient-to-br ${currentAvatar.accent}` : 'bg-slate-100'} text-5xl shadow-inner`}>
                                <span aria-hidden="true">{currentAvatar ? currentAvatar.emoji : '🙂'}</span>
                            </div>
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">foto de perfil</p>
                                <p className="mt-2 text-lg font-extrabold text-slate-900">{currentAvatar ? currentAvatar.label : 'Sin avatar seleccionado'}</p>
                                <p className="mt-1 text-sm leading-6 text-slate-600">Elige un avatar y luego guarda el perfil para que tambien cambie arriba.</p>
                            </div>
                        </div>

                        <div className="mt-4 rounded-[22px] border border-slate-900/10 bg-[rgba(246,249,252,0.86)] p-4">
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">vista de perfil</p>
                            <div className="mt-3 flex items-center gap-4">
                                <div className={`grid h-16 w-16 place-content-center rounded-[22px] ${currentAvatar ? `bg-gradient-to-br ${currentAvatar.accent}` : 'bg-slate-100'} text-4xl shadow-inner`}>
                                    <span aria-hidden="true">{currentAvatar ? currentAvatar.emoji : '🙂'}</span>
                                </div>
                                <div>
                                    <p className="text-lg font-extrabold text-slate-900">{watch('name') || 'Tu nombre'}</p>
                                    <p className="text-sm text-slate-600">{watch('email') || 'tu@email.com'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">galeria</p>
                            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {avatarOptions.map((avatar) => {
                                    const isSelected = avatar.id === selectedAvatar

                                    return (
                                        <button
                                            key={avatar.id}
                                            type="button"
                                            onClick={() => handleAvatarChange(avatar.id)}
                                            className={`rounded-[22px] border p-3 text-left transition-transform hover:-translate-y-0.5 ${isSelected ? 'border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/10' : 'border-slate-900/10 bg-white text-slate-900 hover:border-slate-900/25'}`}
                                            aria-pressed={isSelected}
                                        >
                                            <span className={`grid h-12 w-12 place-content-center rounded-2xl bg-gradient-to-br ${avatar.accent} text-3xl`} aria-hidden="true">
                                                {avatar.emoji}
                                            </span>
                                            <span className={`mt-3 block text-sm font-extrabold ${isSelected ? 'text-white' : 'text-slate-900'}`}>{avatar.label}</span>
                                            <span className={`mt-1 block text-xs ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>Elegir avatar</span>
                                        </button>
                                    )
                                })}
                            </div>
                            {errors.avatar && (
                                <div className="mt-4">
                                    <ErrorMessage>{errors.avatar.message}</ErrorMessage>
                                </div>
                            )}
                        </div>
                    </section>

                    <div className="form-field">
                        <label className="form-label" htmlFor="name">Nombre</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Tu Nombre"
                            className="form-input"
                            {...register("name", {
                                required: "Nombre de usuario es obligatoro",
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Tu Email"
                            className="form-input"
                            {...register("email", {
                                required: "EL e-mail es obligatorio",
                                pattern: {
                                    value: /\S+@\S+\.\S+/,
                                    message: "E-mail no válido",
                                },
                            })}
                        />
                        {errors.email && (
                            <ErrorMessage>{errors.email.message}</ErrorMessage>
                        )}
                    </div>
                    <input
                        type="submit"
                        value='Guardar Cambios'
                        className="button-primary w-full cursor-pointer"
                    />
                </form>
            </div>
        </>
    )
}
