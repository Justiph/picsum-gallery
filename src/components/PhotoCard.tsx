import { Link } from 'react-router-dom'
import type { PicsumPhoto } from '../libs/api'


export default function PhotoCard({ photo }: { photo: PicsumPhoto }) {
    // Use a small, fixed thumbnail size to keep grid light
    const thumbUrl = `https://picsum.photos/id/${photo.id}/300/200`
    return (
        <Link
            to={`/photos/${photo.id}`}
            state={{ photo }}
            className="card card-hover block overflow-hidden"
        >
            <img
                src={thumbUrl}
                alt={`Photo by ${photo.author}`}
                loading="lazy"
                className="h-48 w-full object-cover"
            />
            <div className="p-3">
                <p className="truncate text-sm text-gray-700"><span className="font-medium">Author:</span> {photo.author}</p>
            </div>
        </Link>
    )
}