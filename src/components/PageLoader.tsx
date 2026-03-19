export function PageLoader() {
    return (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100/20 backdrop-blur-[2px] z-10">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-violet-500 rounded-full animate-spin" />
        </div>
    );
}
