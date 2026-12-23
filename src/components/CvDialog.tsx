import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { EMBED } from '../lib/router'

/** Embed build only: the host blocks file downloads, so the CV opens on screen at #cv. */
export default function CvDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!EMBED) return
    const sync = () => { if (location.hash === '#cv') ref.current?.showModal(); else ref.current?.close() }
    sync()
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  if (!EMBED) return null
  return (
    <dialog ref={ref} aria-label="CV of Benjamin Ossai" onClose={() => { if (location.hash === '#cv') history.replaceState(null, '', '#home') }} className="m-auto max-h-[92dvh] w-[min(94vw,860px)] overflow-auto rounded-2xl bg-white p-0 backdrop:bg-black/60">
      <button type="button" aria-label="Close CV" onClick={() => ref.current?.close()} className="sticky left-full top-3 mr-3 grid size-11 place-items-center rounded-full bg-[#14161a] text-white"><X size={20} aria-hidden /></button>
      <img src="./images/cv.webp" alt="One-page CV of Benjamin Ossai, entry-level data analyst" width={1240} height={1754} className="-mt-11 h-auto w-full" />
    </dialog>
  )
}
