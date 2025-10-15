import { useEffect, useRef } from 'react'


/**
* Calls `onIntersect` when the sentinel enters the viewport.
* Returns the ref to attach to the sentinel element.
*/
export function useInfiniteScroll(onIntersect: () => void, enabled = true) {
    const ref = useRef<HTMLDivElement | null>(null)


    useEffect(() => {
        if (!enabled) return
        const el = ref.current
        if (!el) return


        const io = new IntersectionObserver((entries) => {
            const [entry] = entries
            if (entry.isIntersecting) onIntersect()
        }, { rootMargin: '800px 0px' })


        io.observe(el)
        return () => io.disconnect()
    }, [onIntersect, enabled])


    return ref
}