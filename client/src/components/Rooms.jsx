import { rooms, CONTACT } from '../data'

export default function Rooms() {
  return (
    <section id="rooms" className="bg-sand-200/60 py-20">
      <div className="max-w-6xl mx-auto px-5">
        <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">Rooms & Pricing</p>
        <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-3">Pick a room, take the key.</h2>
        <p className="text-ink/70 max-w-xl mb-14">
          All rooms are AC (unless noted), fully furnished, and come with the same core amenities.
          Rent is per room; sharing is noted below each tag.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {rooms.map((r) => (
            <div key={r.id} className="key-tag bg-sand-50 border border-verandah-900/10 rounded-lg px-5 pt-7 pb-6 shadow-sm">
              <h3 className="font-display text-lg text-verandah-900">{r.name}</h3>
              <p className="text-xs text-ink/60 mt-1">{r.sharing}</p>
              <p className="font-mono text-2xl text-brass-600 mt-5">
                ₹{r.rent.toLocaleString('en-IN')}
                <span className="text-xs text-ink/50 font-body"> /month</span>
              </p>
              <a
                href={`https://wa.me/91${CONTACT.whatsappNumber}?text=${encodeURIComponent(`Hi, I'm interested in the ${r.name} (₹${r.rent}/month) at Naimi PG.`)}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-medium text-verandah-900 border-b border-brass-500 hover:text-brass-600"
              >
                Enquire on WhatsApp →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
