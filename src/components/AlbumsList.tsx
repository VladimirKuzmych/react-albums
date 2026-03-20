import { useNavigate } from 'react-router-dom';
import type { Album } from '../api/albums';
import { useUsers } from '../hooks/useUsers';

interface AlbumsListProps {
    albums: Album[];
}

export function AlbumsList({ albums }: AlbumsListProps) {
    const navigate = useNavigate();
    const { data: users } = useUsers();
    const usernameById = Object.fromEntries((users ?? []).map((u) => [u.id, u.username]));

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {albums.map((album) => (
                        <tr
                            key={album.id}
                            className="hover:bg-gray-50 transition-colors cursor-pointer"
                            onClick={() => navigate(`/albums/${album.id}`)}
                        >
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{album.id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{album.title}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{usernameById[album.userId] ?? album.userId}</td>
                        </tr>
                    ))}

                    {albums.length === 0 && (
                        <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center" colSpan={3}>No albums found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
