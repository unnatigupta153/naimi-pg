export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-start">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">About Naimi PG</p>
        <h2 className="font-display text-3xl md:text-4xl text-verandah-900 leading-tight">
          Safe, clean and affordable — run like a home, not a hostel.
        </h2>
      </div>
      <div className="text-ink/80 font-body leading-relaxed space-y-4">
        <p>
          Naimi PG Accommodation provides safe, clean, comfortable and fully furnished stays for boys
          and girls in Goregaon East, Mumbai. We're built for working professionals and students who
          need reliable connectivity to Metro stations and the corporate parks that line the Western
          Express Highway.
        </p>
        <p>
          Every unit is managed directly by our team — no middlemen, no brokerage — with daily
          housekeeping, CCTV coverage and round-the-clock security so you can focus on work or
          college, not on chores.
        </p>
        <div className="pt-2 grid grid-cols-2 gap-4 text-sm">
          <div className="border-l-2 border-brass-500 pl-3">
            <p className="font-medium text-verandah-900">Owner</p>
            <p>Akram Naimi</p>
          </div>
          <div className="border-l-2 border-brass-500 pl-3">
            <p className="font-medium text-verandah-900">Marketing Manager</p>
            <p>Musharraf Shah</p>
          </div>
        </div>
      </div>
    </section>
  )
}
