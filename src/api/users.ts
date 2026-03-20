import { apiClient } from './client';

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

export const usersApi = {
    getAll: () => apiClient.get<User[]>('/users').then((r) => r.data),
    getById: (id: number) => apiClient.get<User>(`/users/${id}`).then((r) => r.data),
};
