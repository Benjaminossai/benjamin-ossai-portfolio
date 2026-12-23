import { btn } from '../components/ui'
import { Link } from '../lib/router'

export default function NotFound() {
  return (
    <section className="wrap page-in py-[clamp(5rem,14vw,10rem)]">
      <div aria-hidden className="mb-10 flex max-w-[17rem] flex-wrap gap-2.5">
        {Array.from({ length: 40 }, (_, i) => <span key={i} className={`size-3.5 rounded-full ${i === 27 ? 'border-2 border-alert' : 'bg-mid'}`} />)}
      </div>
      <h1 className="text-[clamp(2.2rem,6vw,4rem)]">404: this page is missing</h1>
      <p className="mt-4 max-w-[46ch] text-lg text-soft">The address may have changed or been typed incorrectly. My projects are all still here.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link to="/" className={btn.solid}>Go to the home page</Link><Link to="/#projects" className={btn.line}>See my projects</Link></div>
    </section>
  )
}
