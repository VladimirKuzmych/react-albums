import { Link } from 'react-router-dom';

interface BreadcrumbItem {
    label: string;
    to?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                    <span key={index} className="flex items-center gap-1.5">
                        {index > 0 && <span className="text-gray-300">/</span>}
                        {item.to && !isLast ? (
                            <Link to={item.to} className="hover:text-violet-600 transition-colors">
                                {item.label}
                            </Link>
                        ) : (
                            <span className={isLast ? 'text-gray-900 font-medium' : undefined}>{item.label}</span>
                        )}
                    </span>
                );
            })}
        </nav>
    );
}
