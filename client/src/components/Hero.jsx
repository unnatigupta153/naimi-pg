import { CONTACT } from '../data'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-verandah-900 text-sand-50">
      <div className="absolute inset-0 grain-overlay pointer-events-none" />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-brass-500/10 blur-3xl" />
      <div className="max-w-6xl mx-auto px-5 pt-20 pb-24 md:pt-28 md:pb-32 relative">
        <p className="font-mono text-xs tracking-[0.2em] text-brass-400 uppercase mb-5">
          Goregaon East · Mumbai 400097
        </p>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.08] max-w-3xl">
          A set of keys, a room of your own, a city within reach.
        </h1>
        <p className="mt-6 max-w-xl text-sand-100/80 font-body text-base md:text-lg">
          Naimi PG houses working professionals and students a short walk from Nirlon Knowledge Park
          and NESCO — fully furnished, zero brokerage, and looked after every single day.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#rooms"
            className="bg-brass-500 text-verandah-950 font-medium px-6 py-3 rounded-full hover:bg-brass-400 transition-colors"
          >
            See Rooms & Pricing
          </a>
          <a
            href={`https://wa.me/91${CONTACT.whatsappNumber}?text=${encodeURIComponent('Hi, I want to know more about Naimi PG rooms.')}`}
            target="_blank" rel="noopener noreferrer"
            className="border border-sand-50/30 px-6 py-3 rounded-full hover:border-brass-400 hover:text-brass-400 transition-colors"
          >
            WhatsApp Us
          </a>
        </div>
        <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl border-t border-sand-50/15 pt-8">
          {[
            ['4', 'Room categories'],
            ['24×7', 'Security & CCTV'],
            ['0', 'Brokerage charged'],
            ['13', 'Corporate parks nearby'],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="font-display text-3xl text-brass-400">{n}</dt>
              <dd className="text-sm text-sand-100/70 mt-1">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
