import { useLoaderData } from 'react-router-dom';
import type { Album } from '../api/albums';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlbumForm } from '../components/AlbumForm';

export function AlbumDetailPage() {
    const album = useLoaderData() as Album;

    return (
        <div className="px-6 pb-2 pt-4">
            <Breadcrumbs
                items={[
                    { label: 'Home', to: '/' },
                    { label: 'Albums', to: '/albums' },
                    { label: `Album #${album.id}` },
                ]}
            />
            <AlbumForm album={album} />
        </div>
    );
}
