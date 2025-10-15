import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchPhotos, type PicsumPhoto } from '../libs/api'
import PhotoCard from '../components/PhotoCard'
import Spinner from '../components/Spinner'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'


const PAGE_SIZE = 30


export default function PhotosList() {
    const [photos, setPhotos] = useState<PicsumPhoto[]>([])
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [hasMore, setHasMore] = useState(true)


    const load = useCallback(async () => {
        if (loading || !hasMore) return
        setLoading(true)
        setError(null)
        try {
            const data = await fetchPhotos(page, PAGE_SIZE)
            setPhotos(prev => [...prev, ...data])
            setHasMore(data.length === PAGE_SIZE)
            setPage(prev => prev + 1)
        } catch (e: any) {
            setError(e?.message ?? 'Failed to load photos')
        } finally {
            setLoading(false)
        }
    }, [page, loading, hasMore])


    useEffect(() => {
        load()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    const onIntersect = useCallback(() => {
        if (!loading && hasMore) load()
    }, [load, loading, hasMore])


    const sentinelRef = useInfiniteScroll(onIntersect, hasMore)


    const content = useMemo(() => (
        <>
            {photos.length === 0 && !loading && !error && (
                <div className="card p-10 text-center">
                    <p className="text-gray-600">No photos yet. Try scrolling to load more.</p>
                </div>
            )}


            <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {photos.map(p => (
                    <PhotoCard key={`${p.id}-${p.download_url}`} photo={p} />
                ))}
            </div>


            {loading && <Spinner label="Loading more photos…" />}
            {error && (
                <div className="card p-4 text-center text-red-600">{error}</div>
            )}


            {!hasMore && photos.length > 0 && (
                <p className="text-center text-gray-400 py-6">— End of list —</p>
            )}


            {/* Sentinel for infinite scroll */}
            <div ref={sentinelRef} />
        </>
    ), [photos, loading, error, hasMore, sentinelRef])


    return (
        <main className="container-padded py-8">
            <header className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">Picsum Gallery</h1>
                        <p className="mt-1 text-gray-500">Scroll to load more. Click any photo for details.</p>
                    </div>
                </div>
            </header>
            {content}
        </main>
    )
}