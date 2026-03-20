import { useQuery } from '@tanstack/react-query';
import { usersApi } from '../api/users';

export const userKeys = {
    all: ['users'] as const,
    detail: (id: number) => ['users', id] as const,
};

export function useUsers() {
    return useQuery({
        queryKey: userKeys.all,
        queryFn: usersApi.getAll,
        staleTime: 5 * 60 * 1000, // treat as fresh for 5 minutes
    });
}

export function useUser(id: number) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => usersApi.getById(id),
    });
}
