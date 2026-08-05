import {
    Popover,
    PopoverButton,
    PopoverPanel,
    Transition
  } from '@headlessui/react'
import { Link } from 'react-router-dom'
import { Fragment } from 'react'
import { User } from '../types'
import { useQueryClient } from '@tanstack/react-query'
import { getAvatarOption } from '@/utils/avatars'
  

  type NavMenuProps ={
    name: User['name']
    avatar: User['avatar']
  }

  export const NavMenu = ({name, avatar: avatarId}: NavMenuProps) => {

    const queryClient = useQueryClient()
    const avatar = getAvatarOption(avatarId)
    const logout = () =>{
      localStorage.removeItem('AUTH_TOKEN')
      queryClient.invalidateQueries({queryKey: ['user']})
    }
    return (
      <Popover className='relative z-[60]'>
        <div className='flex items-center gap-3'>
          <div className={`grid h-12 w-12 place-content-center rounded-full bg-gradient-to-br ${avatar.accent} text-2xl shadow-inner`} aria-hidden='true'>
            {avatar.emoji}
          </div>
          <div className='hidden rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 sm:block'>
            <p className='font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500'>equipo activo</p>
            <p className='text-sm font-semibold text-slate-800'>{name}</p>
          </div>
          <PopoverButton className='inline-flex items-center gap-x-1 rounded-full border border-slate-900/10 bg-slate-900 px-3 py-3 text-xs font-semibold leading-6 text-white shadow-lg shadow-slate-900/10'>
            <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' className='h-6 w-6 text-white' aria-hidden='true'>
              <path strokeLinecap='round' d='M4 7h16M4 12h16M4 17h16' />
            </svg>
          </PopoverButton>
        </div>
  
        <Transition
          as={Fragment}
          enter='transition ease-out duration-200'
          enterFrom='opacity-0 translate-y-1'
          enterTo='opacity-100 translate-y-0'
          leave='transition ease-in duration-150'
          leaveFrom='opacity-100 translate-y-0'
          leaveTo='opacity-0 translate-y-1'
        >
          <PopoverPanel className='absolute right-0 z-[70] mt-4 flex w-72 max-w-[calc(100vw-2rem)] origin-top-right'>
            {({ close }) => (
              <div className='w-full shrink rounded-[28px] border border-slate-900/10 bg-[rgba(255,255,255,0.94)] p-4 text-sm leading-6 text-slate-900 shadow-[0_20px_60px_rgba(17,32,49,0.16)] backdrop-blur-xl'>
                <div className='border-b border-slate-900/10 pb-3'>
                  <div className={`mb-3 grid h-16 w-16 place-content-center rounded-[22px] bg-gradient-to-br ${avatar.accent} text-4xl shadow-inner`} aria-hidden='true'>
                    {avatar.emoji}
                  </div>
                  <p className='font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500'>sesion actual</p>
                  <p className='mt-1 text-base font-semibold text-slate-900'>{name}</p>
                </div>
                <Link
                  to='/profile'
                  className='mt-3 block rounded-2xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  onClick={() => close()}
                >
                  Mi Perfil
                </Link>
                <Link
                  to='/'
                  className='block rounded-2xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  onClick={() => close()}
                >
                  Mis Proyectos
                </Link>
                <button
                  className='block rounded-2xl px-3 py-2 text-left font-semibold text-[#8c3f26] hover:bg-[rgba(182,90,60,0.08)] hover:text-[#7a341f]'
                  type='button'
                  onClick={() => {
                    close()
                    logout()
                  }}
                >
                  Cerrar Sesión
                </button>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    )
  }
