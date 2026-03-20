import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import { useDebouncedCallback } from '../hooks/useDebouncedCallback';

export function AlbumsFilter() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: users } = useUsers();

    const selectedUserId = searchParams.get('userId') ?? '';
    const [titleInput, setTitleInput] = useState(searchParams.get('title') ?? '');

    const updateTitle = useDebouncedCallback((value: string) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (value) {
                next.set('title', value);
            } else {
                next.delete('title');
            }
            next.delete('page');
            return next;
        });
    }, 300);

    const updateUserId = (value: string) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (value) {
                next.set('userId', value);
            } else {
                next.delete('userId');
            }
            next.delete('page');
            return next;
        });
    };

    return (
        <div className="flex gap-4">
            <input
                type="search"
                placeholder="Filter by title..."
                value={titleInput}
                onChange={(e) => {
                    setTitleInput(e.target.value);
                    updateTitle(e.target.value);
                }}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 max-w-xs"
            />
            <select
                value={selectedUserId}
                onChange={(e) => updateUserId(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">All users</option>
                {(users ?? []).map((user) => (
                    <option key={user.id} value={user.id}>{user.username}</option>
                ))}
            </select>
        </div>
    );
}
