import { Link, useLocation, useNavigate } from 'react-router-dom'

const tabs = [
    { name: 'Mi Cuenta', href: '/profile', icon: 'user' },
    { name: 'Cambiar Password', href: '/profile/password', icon: 'fingerprint' },
]

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
}

export default function Tabs() {
    const navigate = useNavigate()
    const location = useLocation()
    const currentTab = tabs.filter(tab => tab.href === location.pathname)[0].href

    const renderIcon = (icon: string, active: boolean) => {
        const iconClassName = classNames(
            active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600',
            '-ml-0.5 mr-2 h-5 w-5'
        )

        if (icon === 'fingerprint') {
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 0 0-6 6v2m12-2a6 6 0 0 0-12 0m12 0v1c0 5-2 9-5 11m-1-11v3c0 3-1 5-3 7m7-10v1c0 3 .5 5 2 7" />
                </svg>
            )
        }

        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />
            </svg>
        )
    }
    
    return (
        <div className='tab-shell'>
            <div className="sm:hidden">
                <label htmlFor="tabs" className="sr-only">
                    Select a tab
                </label>
                <select
                    id="tabs"
                    name="tabs"
                    className="form-input"
                    onChange={ (e: React.ChangeEvent<HTMLSelectElement>) => navigate(e.target.value) }
                    value={currentTab}
                >
                    {tabs.map((tab) => {
                        return (
                            <option 
                                value={tab.href}
                                key={tab.name}>{tab.name}</option>
                        )
                    })}
                </select>
            </div>

            <div className="hidden sm:block">
                <div>
                    <nav className="flex flex-wrap gap-2" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const isActive = location.pathname === tab.href

                            return (
                                <Link
                                    key={tab.name}
                                    to={tab.href}
                                    className={classNames(
                                        isActive
                                            ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                                            : 'text-slate-600 hover:bg-white hover:text-slate-900',
                                        'tab-link group'
                                    )}
                                >
                                    {renderIcon(tab.icon, isActive)}
                                    <span>{tab.name}</span>
                                </Link>
                            )
                        })}
                    </nav>
                </div>
            </div>
        </div>
    )
}
