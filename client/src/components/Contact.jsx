import { useState } from 'react'
import axios from 'axios'
import { CONTACT, rooms } from '../data'

const initial = { name: '', phone: '', email: '', roomType: rooms[0].name, message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState({ state: 'idle', error: '' })

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.phone) {
      setStatus({ state: 'error', error: 'Name and phone number are required.' })
      return
    }
    setStatus({ state: 'loading', error: '' })
    try {
      await axios.post('/api/inquiries', form)
      setStatus({ state: 'success', error: '' })
      setForm(initial)
    } catch (err) {
      setStatus({
        state: 'error',
        error: err?.response?.data?.message || 'Could not send enquiry. Please call or WhatsApp us directly.',
      })
    }
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-14">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-brass-600 uppercase mb-3">Contact</p>
        <h2 className="font-display text-3xl md:text-4xl text-verandah-900 mb-6">Come take a look.</h2>
        <p className="text-ink/70 mb-8 max-w-md">
          Reach out directly, or send an enquiry and our team will get back to you with availability.
        </p>
        <dl className="space-y-4 text-sm">
          <div className="flex gap-3">
            <dt className="text-ink/50 w-24 shrink-0">Call</dt>
            <dd><a className="text-verandah-900 font-medium hover:text-brass-600" href={`tel:+91${CONTACT.callNumber}`}>+91 {CONTACT.callNumber}</a></dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-ink/50 w-24 shrink-0">WhatsApp</dt>
            <dd><a className="text-verandah-900 font-medium hover:text-brass-600" href={`https://wa.me/91${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer">+91 {CONTACT.whatsappNumber}</a></dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-ink/50 w-24 shrink-0">Email</dt>
            <dd><a className="text-verandah-900 font-medium hover:text-brass-600" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-ink/50 w-24 shrink-0">Address</dt>
            <dd className="text-ink/80">{CONTACT.address}</dd>
          </div>
        </dl>
      </div>

      <form onSubmit={onSubmit} className="bg-sand-200/50 border border-verandah-900/10 rounded-lg p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-ink/70" htmlFor="name">Name *</label>
            <input id="name" name="name" value={form.name} onChange={update} required
              className="mt-1 w-full rounded-md border border-verandah-900/15 bg-sand-50 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink/70" htmlFor="phone">Phone *</label>
            <input id="phone" name="phone" value={form.phone} onChange={update} required
              className="mt-1 w-full rounded-md border border-verandah-900/15 bg-sand-50 px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-ink/70" htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={form.email} onChange={update}
            className="mt-1 w-full rounded-md border border-verandah-900/15 bg-sand-50 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-xs font-medium text-ink/70" htmlFor="roomType">Room Type</label>
          <select id="roomType" name="roomType" value={form.roomType} onChange={update}
            className="mt-1 w-full rounded-md border border-verandah-900/15 bg-sand-50 px-3 py-2 text-sm">
            {rooms.map(r => <option key={r.id} value={r.name}>{r.name} — ₹{r.rent.toLocaleString('en-IN')}/mo</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-ink/70" htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={3} value={form.message} onChange={update}
            className="mt-1 w-full rounded-md border border-verandah-900/15 bg-sand-50 px-3 py-2 text-sm" />
        </div>

        <button
          type="submit"
          disabled={status.state === 'loading'}
          className="w-full bg-verandah-900 text-sand-50 font-medium py-2.5 rounded-full hover:bg-brass-500 hover:text-verandah-950 transition-colors disabled:opacity-60"
        >
          {status.state === 'loading' ? 'Sending…' : 'Send Enquiry'}
        </button>

        {status.state === 'success' && (
          <p className="text-sm text-verandah-700">Thanks — we've received your enquiry and will call you shortly.</p>
        )}
        {status.state === 'error' && (
          <p className="text-sm text-red-700">{status.error}</p>
        )}
      </form>
    </section>
  )
}
