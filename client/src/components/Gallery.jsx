const labels = ['Building Entrance', 'Common Area', 'Kitchen', 'Bathroom', 'Washroom', 'Wardrobe & Storage']

export default function Gallery() {
  return (
    <section id="gallery" className="bg-verandah-900 py-20">
      <div className="max-w-6xl mx-auto px-5">
        <p className="font-mono text-xs tracking-[0.2em] text-brass-400 uppercase mb-3">Gallery</p>
        <h2 className="font-display text-3xl md:text-4xl text-sand-50 mb-3">A look inside.</h2>
        <p className="text-sand-100/70 max-w-xl mb-10">
          Replace these placeholders with your own photos — drop files in{' '}
          <code className="font-mono text-brass-400">client/src/assets/gallery/</code> and update the paths below.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {labels.map((label) => (
            <div
              key={label}
              className="aspect-[4/3] rounded-lg bg-verandah-800 border border-sand-50/10 flex items-end p-4 hover:border-brass-500/50 transition-colors"
            >
              <span className="text-xs font-mono text-sand-100/60">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
