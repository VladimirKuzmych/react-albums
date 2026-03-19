interface PaginatorProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export function Paginator({ page, totalPages, onPageChange }: PaginatorProps) {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex items-center justify-center gap-1 py-4">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-md cursor-pointer text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
                ← Prev
            </button>

            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onPageChange(p)}
                    className={`min-w-[36px] px-3 py-1.5 rounded-md cursor-pointer text-sm font-medium transition-colors ${p === page
                        ? 'bg-violet-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                        }`}
                >
                    {p}
                </button>
            ))}

            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-md cursor-pointer text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
                Next →
            </button>
        </div>
    );
}
