import { useLoaderData, useSearchParams } from "react-router-dom";
import type { PageData } from "../types/page-data";
import { Paginator } from "../components/Paginator";
import type { Album } from "../api/albums";
import { PAGE_SIZE } from "./AlbumsPage.loader";
import { AlbumsFilter } from "../components/AlbumsFilter";
import { AlbumsList } from "../components/AlbumsList";
import { Breadcrumbs } from "../components/Breadcrumbs";

export function AlbumsPage() {
    const { data: albums, total } = useLoaderData() as PageData<Album>;
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') ?? '1', 10);
    const totalPages = Math.ceil(total / PAGE_SIZE);

    const handlePageChange = (newPage: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', String(newPage));
            return next;
        });
    };

    return (
        <div className="px-6 pb-2 pt-4 h-full flex flex-col">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Albums' }]} />
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">Albums</h1>
                <AlbumsFilter />
            </div>
            <AlbumsList albums={albums} />
            <Paginator page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
    );
}
