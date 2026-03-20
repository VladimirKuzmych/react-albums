import type { LoaderFunctionArgs } from 'react-router-dom';
import { albumsApi } from '../api/albums';

export async function albumDetailLoader({ params }: LoaderFunctionArgs) {
    const id = parseInt(params.id!, 10);
    return albumsApi.getById(id);
}
