import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './pages/Layout';
import { LoginPage } from './pages/LoginPage';
import { albumsLoader } from './pages/AlbumsPage.loader';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: 'albums',
                loader: albumsLoader,
                lazy: async () => ({ Component: (await import('./pages/AlbumsPage')).AlbumsPage }),
            },
        ],
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
]);
