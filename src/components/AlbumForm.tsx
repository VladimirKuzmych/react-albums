import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { Album } from '../api/albums';
import { albumsApi } from '../api/albums';
import { useUsers } from '../hooks/useUsers';

interface AlbumFormProps {
    album: Album;
}

export function AlbumForm({ album }: AlbumFormProps) {
    const { data: users } = useUsers();

    const [title, setTitle] = useState(album.title);
    const [userId, setUserId] = useState(album.userId);

    const { mutate, isPending, isSuccess, isError } = useMutation({
        mutationFn: () => albumsApi.update(album.id, { title, userId }),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutate();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="title">
                        Title
                    </label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>

                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="userId">
                        User
                    </label>
                    <select
                        id="userId"
                        value={userId}
                        onChange={(e) => setUserId(parseInt(e.target.value, 10))}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        {(users ?? []).map((user) => (
                            <option key={user.id} value={user.id}>
                                {user.username}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {isSuccess && (
                <p className="text-sm text-green-600">Album updated successfully.</p>
            )}
            {isError && (
                <p className="text-sm text-red-600">Failed to update album. Please try again.</p>
            )}

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 transition-colors disabled:opacity-50"
                >
                    {isPending ? 'Saving…' : 'Save changes'}
                </button>
            </div>
        </form>
    );
}
