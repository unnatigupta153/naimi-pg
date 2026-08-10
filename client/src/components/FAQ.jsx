import { useState } from 'react'
import { faqs } from '../data'

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section id="faq" className="max-w-4xl mx-auto px-5 py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">FAQs</p>
      <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-10">Good to know.</h2>
      <div className="divide-y divide-verandah-900/10 border-t border-b border-verandah-900/10">
        {faqs.map((f, i) => {
          const open = openIdx === i
          return (
            <div key={f.q}>
              <button
                className="w-full flex items-center justify-between text-left py-5 font-medium text-verandah-900"
                onClick={() => setOpenIdx(open ? -1 : i)}
                aria-expanded={open}
              >
                {f.q}
                <span className="font-mono text-brass-500 ml-4">{open ? '−' : '+'}</span>
              </button>
              {open && <p className="pb-5 text-ink/70 text-sm leading-relaxed">{f.a}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
