import { useLoaderData, useSearchParams } from "react-router-dom";
import type { PageData } from "../types/page-data";
import { Paginator } from "../components/Paginator";
import type { Album } from "../api/albums";

const PAGE_SIZE = 20;

export function AlbumsPage() {
    const { data: albums, total } = useLoaderData() as PageData<Album>;
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') ?? '1', 10);
    const totalPages = Math.ceil(total / PAGE_SIZE);

    const handlePageChange = (newPage: number) => {
        setSearchParams({ page: String(newPage) });
    };

    return (
        <div className="px-6 pb-2 pt-4 h-full flex flex-col">
            <h1 className="text-2xl font-bold mb-4">Albums</h1>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {albums.map((album) => (
                            <tr key={album.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{album.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{album.userId}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{album.title}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Paginator page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
    );
}
