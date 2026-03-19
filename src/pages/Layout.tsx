import { NavLink, Outlet, useNavigation } from 'react-router-dom';

export function Layout() {
    const navigation = useNavigation();

    return (
        <>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/albums">Albums</NavLink>
            </nav>
            <main>
                {navigation.state === 'loading' && <div>Loading...</div>}
                <Outlet />
            </main>
        </>
    );
}
