import { testimonials } from '../data'

export default function Testimonials() {
  return (
    <section className="bg-sand-200/60 py-20">
      <div className="max-w-6xl mx-auto px-5">
        <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">Residents' Voices</p>
        <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-10">Home away from home.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="bg-sand-50 rounded-lg p-6 border border-verandah-900/10">
              <p className="font-display text-lg text-verandah-900 leading-snug">"{t.quote}"</p>
              <footer className="mt-4 text-sm text-ink/60">
                {t.name} <span className="text-ink/40">— {t.city}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
