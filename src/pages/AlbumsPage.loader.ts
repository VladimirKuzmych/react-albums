import type { LoaderFunctionArgs } from 'react-router-dom';
import { albumsApi } from '../api/albums';
import { queryClient } from '../api/queryClient';
import { userKeys } from '../hooks/useUsers';
import { usersApi } from '../api/users';

export const PAGE_SIZE = 20;

export async function albumsLoader({ request }: LoaderFunctionArgs) {
    // prefetch users into the cache — non-blocking, runs in parallel with albums fetch
    queryClient.prefetchQuery({ queryKey: userKeys.all, queryFn: usersApi.getAll });
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') ?? '1', 10);
    const offset = (page - 1) * PAGE_SIZE;

    const userId = url.searchParams.get('userId');
    const title = url.searchParams.get('title');

    return albumsApi.getPage({
        _limit: PAGE_SIZE,
        _start: offset,
        ...(userId ? { userId: parseInt(userId, 10) } : {}),
        ...(title ? { title_like: title } : {}),
    });
}
