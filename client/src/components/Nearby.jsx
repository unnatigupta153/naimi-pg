import { nearby } from '../data'

export default function Nearby() {
  return (
    <section id="nearby" className="max-w-6xl mx-auto px-5 py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">Location</p>
      <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-3">Close to where you work.</h2>
      <p className="text-ink/70 max-w-xl mb-10">
        Goregaon East sits between two of Mumbai's biggest office clusters — Nirlon Knowledge Park and
        NESCO IT Park — home to teams from Morgan Stanley, Barclays, Deutsche Bank, JPMorgan Chase,
        Citi, IBM, HSBC, KPMG and PwC.
      </p>
      <div className="flex flex-wrap gap-2.5">
        {nearby.map((n) => (
          <span
            key={n}
            className="text-sm bg-sand-200/70 border border-verandah-900/10 rounded-full px-4 py-1.5 text-ink/80"
          >
            {n}
          </span>
        ))}
      </div>
    </section>
  )
}
