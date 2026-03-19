import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './pages/Layout';
import { LoginPage } from './pages/LoginPage';
import { albumsApi } from './api/albums';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: 'albums',
                loader: ({ request }) => {
                    const url = new URL(request.url);
                    const page = parseInt(url.searchParams.get('page') ?? '1', 10);
                    const limit = 20;
                    const offset = (page - 1) * limit;
                    return albumsApi.getPage({ _limit: limit, _start: offset });
                },
                lazy: async () => ({ Component: (await import('./pages/AlbumsPage')).AlbumsPage }),
            },
        ],
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
]);
