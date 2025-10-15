export default function Spinner({ label = 'Loading…' }: { label?: string }) {
    return (
        <div className="flex items-center justify-center gap-3 py-6 text-gray-500">
            <svg className="animate-spin h-5 w-5 text-brand-500 drop-shadow-[0_0_6px_rgba(75,121,255,0.35)]" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.15" />
                <path d="M22 12a10 10 0 0 1-10 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <span className="text-sm">{label}</span>
        </div>
    )
}