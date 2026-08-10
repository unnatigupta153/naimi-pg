import { CONTACT } from '../data'

export default function Footer() {
  return (
    <footer className="bg-verandah-950 text-sand-100/70 py-10">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-6 text-sm">
        <div>
          <p className="font-display text-lg text-sand-50">Naimi <span className="text-brass-400">PG</span></p>
          <p className="mt-1 text-xs">Comfort. Safety. Care.</p>
        </div>
        <div>
          <p>{CONTACT.address}</p>
          <p className="mt-1">+91 {CONTACT.callNumber} · {CONTACT.email}</p>
        </div>
        <div className="text-xs text-sand-100/50 md:text-right">
          <p>© {new Date().getFullYear()} Naimi PG. All rights reserved.</p>
          <p className="mt-1 space-x-3">
            <a href="#" className="hover:text-brass-400">Privacy Policy</a>
            <a href="#" className="hover:text-brass-400">Terms & Conditions</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
