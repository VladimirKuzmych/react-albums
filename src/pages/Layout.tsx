import { NavLink, Outlet, useNavigation } from 'react-router-dom';
import { PageLoader } from '../components/PageLoader';
import { navLinks } from '../config/navigation';

export function Layout() {
    const navigation = useNavigation();

    return (
        <div className="flex flex-col h-screen">
            <nav className="flex gap-6 px-6 py-4 border-b border-gray-200 shrink-0">
                {navLinks.map(({ to, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            isActive ? 'font-semibold text-violet-600' : 'hover:text-violet-600 transition-colors'
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>
            <main className="relative flex-1 h-1 overflow-y-auto">
                {navigation.state === 'loading' && <PageLoader />}
                <Outlet />
            </main>
        </div>
    );
}
