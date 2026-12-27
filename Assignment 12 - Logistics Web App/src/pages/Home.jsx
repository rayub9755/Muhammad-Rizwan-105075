import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
const services = [['Express', 'Priority delivery for urgent parcels.'], ['Cash on Delivery', 'We collect payment for online sellers.'], ['Live pricing', 'See the exact fare before you book.']]
export default function Home() {
  const [id, setId] = useState(''), go = useNavigate()
  return (<>
    <section className="rounded-xl bg-indigo-900 px-6 py-12 text-white">
      <h1 className="max-w-xl text-4xl font-black sm:text-5xl">Send a parcel across town without the queue</h1>
      <p className="mt-3 text-indigo-100">Built for small shops and home sellers: clear prices, COD and simple tracking.</p>
      <form className="mt-6 flex max-w-md gap-2" onSubmit={e => { e.preventDefault(); go('/track/' + id.trim().toUpperCase()) }}>
        <input className="text-slate-900" required placeholder="TRK-482910" value={id} onChange={e => setId(e.target.value)} />
        <button className="btn !bg-amber-300 !text-indigo-950">Track</button>
      </form>
      <Link to="/dashboard/new" className="mt-4 inline-block underline">Book a shipment</Link>
    </section>
    <section className="mt-6 grid gap-4 sm:grid-cols-3">
      {services.map(([t, d]) => <div key={t} className="card"><h2 className="font-bold">{t}</h2><p>{d}</p></div>)}
    </section>
  </>)
}
