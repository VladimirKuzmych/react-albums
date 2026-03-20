import type { PageData } from '../types/page-data';
import { apiClient } from './client';

export interface Album {
    id: number;
    userId: number;
    title: string;
}

export const albumsApi = {
    getPage: async (params: {
        _limit: number;
        _start: number;
        userId?: number;
        title_like?: string;
    }): Promise<PageData<Album>> => {
        const { data, headers } = await apiClient.get<Album[]>('/albums', { params });
        const total = parseInt(headers['x-total-count'] ?? '0', 10);
        return { data, total };
    },
    getById: (id: number) => apiClient.get<Album>(`/albums/${id}`).then((r) => r.data),
    create: (data: Omit<Album, 'id'>) => apiClient.post<Album>('/albums', data).then((r) => r.data),
    update: (id: number, data: Partial<Album>) => apiClient.put<Album>(`/albums/${id}`, data).then((r) => r.data),
    remove: (id: number) => apiClient.delete<void>(`/albums/${id}`).then((r) => r.data),
};


