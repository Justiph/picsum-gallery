import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { fetchPhotoById, type PicsumPhoto } from '../libs/api'
import Spinner from '../components/Spinner'


export default function PhotoDetail() {
    const { id = '' } = useParams()
    const location = useLocation()
    const statePhoto = (location.state as any)?.photo as PicsumPhoto | undefined


    const [photo, setPhoto] = useState<PicsumPhoto | undefined>(statePhoto)
    const [loading, setLoading] = useState(!statePhoto)
    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
        if (statePhoto) return
        let active = true
        setLoading(true)
        setError(null)
        fetchPhotoById(id)
            .then((data) => { if (active) setPhoto(data) })
            .catch((e: any) => { if (active) setError(e?.message ?? 'Failed to load') })
            .finally(() => { if (active) setLoading(false) })
        return () => { active = false }
    }, [id, statePhoto])


    if (loading) return <Spinner label="Loading photo…" />
    if (error) return <div className="container-padded py-10 text-red-600">{error}</div>
    if (!photo) return <div className="container-padded py-10 text-gray-500">Photo not found.</div>


    const fullUrl = `https://picsum.photos/id/${photo.id}/1200/800`
    const title = `Untitled (Picsum #${photo.id})`
    const description = 'No description available for this photo.'


    return (
        <main className="container-padded py-6">
            <nav className="mb-4 text-sm">
                <Link to="/photos" className="text-blue-600 hover:underline">← Back to Photos</Link>
            </nav>


            <div className="grid lg:grid-cols-2 gap-6 items-start">
                <div className="card overflow-hidden">
                    <img src={fullUrl} alt={title} className="w-full h-auto object-cover" />
                </div>
                <aside className="card p-5 space-y-3">
                    <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
                    <p className="text-gray-700"><span className="font-medium">Author:</span> {photo.author}</p>
                    <p className="text-gray-500 text-sm">{description}</p>
                    <div className="pt-2 text-sm text-gray-500">
                        <p>Original size: {photo.width} × {photo.height}</p>
                        <a href={photo.download_url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Open original</a>
                    </div>
                </aside>
            </div>
        </main>
    )
}