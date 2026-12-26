import { useRef } from 'react'
import { Maximize2, X } from 'lucide-react'
import { tilt } from '../lib/motion'

/** Screenshot that opens full screen. */
export default function Shot({ src, alt, size, caption }: { src: string; alt: string; size: [number, number]; caption: string }) {
  const box = useRef<HTMLDialogElement>(null)
  return (
    <figure data-depth="rise" className="[perspective:1300px]">
      <button type="button" onPointerMove={tilt} onClick={() => box.current?.showModal()} aria-label={`Enlarge: ${alt}`} className="tilts group relative block w-full overflow-hidden rounded-2xl border border-line bg-white">
        <img src={src} alt={alt} width={size[0]} height={size[1]} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
        <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-night text-white shadow-lg"><Maximize2 size={18} aria-hidden /></span>
      </button>
      <figcaption className="mt-3 max-w-[66ch] text-[.98rem] text-soft">{caption}</figcaption>
      <dialog ref={box} aria-label={alt} onClick={() => box.current?.close()} className="m-auto max-h-[94dvh] max-w-[96vw] overflow-auto rounded-2xl bg-white p-0">
        <button type="button" aria-label="Close" className="fixed right-4 top-4 grid size-12 place-items-center rounded-full bg-night text-white ring-2 ring-white/40"><X size={22} aria-hidden /></button>
        <img src={src} alt={alt} className="block w-[min(96vw,1500px)] max-w-none max-sm:w-[190vw]" />
      </dialog>
    </figure>
  )
}
