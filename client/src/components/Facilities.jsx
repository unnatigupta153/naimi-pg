import { facilities } from '../data'

export default function Facilities() {
  return (
    <section id="facilities" className="max-w-6xl mx-auto px-5 py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">Facilities</p>
      <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-10">Everything's already there.</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-5">
        {facilities.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-ink/80">
            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brass-500 shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </section>
  )
}
