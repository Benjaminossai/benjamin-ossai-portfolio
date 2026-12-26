import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn, ZoomOut } from 'lucide-react'
import { EMBED } from '../lib/router'

const tool = 'grid size-11 place-items-center rounded-full bg-[#14161a] text-white'

/** The CV opens on screen at #cv, to read only. There is no file to download. */
export default function CvDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false), [big, setBig] = useState(false)
  useEffect(() => {
    const sync = () => {
      const on = location.hash === '#cv'
      setOpen(on)
      if (on && !ref.current?.open) { setBig(false); ref.current?.showModal() }
      if (!on) ref.current?.close()
    }
    sync()
    addEventListener('hashchange', sync); addEventListener('popstate', sync)
    return () => { removeEventListener('hashchange', sync); removeEventListener('popstate', sync) }
  }, [])
  return (
    <dialog ref={ref} aria-label="CV of Benjamin Ossai" onContextMenu={e => e.preventDefault()} onClick={e => { if (e.target === ref.current) ref.current?.close() }}
      onClose={() => { setOpen(false); if (location.hash === '#cv') history.replaceState(null, '', EMBED ? '#home' : location.pathname) }}
      className="cv m-auto max-h-[92dvh] w-[min(94vw,860px)] overflow-auto rounded-2xl bg-white p-0 backdrop:bg-black/70">
      <div className="sticky left-0 top-0 z-10 flex justify-end gap-2 border-b border-black/10 bg-white p-2">
        <button type="button" aria-label={big ? 'Make the CV smaller' : 'Make the CV bigger'} onClick={() => setBig(!big)} className={tool}>{big ? <ZoomOut size={20} aria-hidden /> : <ZoomIn size={20} aria-hidden />}</button>
        <button type="button" aria-label="Close CV" onClick={() => ref.current?.close()} className={tool}><X size={20} aria-hidden /></button>
      </div>
      {open && <img src={`${import.meta.env.BASE_URL}images/cv.webp`} draggable={false} width={1654} height={2339} className={`h-auto max-w-none ${big ? 'w-[230%] sm:w-[160%]' : 'w-full'}`}
        alt="One-page CV of Benjamin Ossai, entry-level data analyst in Lagos. It covers a professional summary, technical skills, three data analytics projects, a Higher National Diploma and National Diploma in Chemical Engineering, both Upper Credit, a Google data analytics course certificate and transferable skills. The same projects, skills and education are described on this site." />}
    </dialog>
  )
}
