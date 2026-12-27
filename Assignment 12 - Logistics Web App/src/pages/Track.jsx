import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useShipments } from '../context/ShipmentContext'
import StatusBadge from '../components/StatusBadge'
import TrackingStepper from '../components/TrackingStepper'
export default function Track() {
  const { trackingId } = useParams(), { shipments } = useShipments(), go = useNavigate()
  const [id, setId] = useState(trackingId || '')
  const s = shipments.find(s => s.trackingId === trackingId?.toUpperCase())
  return (<div className="space-y-4">
    <form className="flex gap-2" onSubmit={e => { e.preventDefault(); go('/track/' + id.trim().toUpperCase()) }}>
      <input required placeholder="Enter tracking ID" value={id} onChange={e => setId(e.target.value)} />
      <button className="btn">Track</button>
    </form>
    {trackingId && !s && <p>No shipment found for {trackingId}. Check the ID and try again.</p>}
    {s && <div className="card space-y-4">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">{s.trackingId}</h1><StatusBadge status={s.status} /></div>
      <p>{s.fromCity} to {s.toCity}, {s.type}</p>
      <TrackingStepper status={s.status} />
      <ul className="text-sm">{[...s.history].reverse().map(h => <li key={h.at}>{new Date(h.at).toLocaleString()}: <b>{h.status}</b>{h.note && `. ${h.note}`}</li>)}</ul>
      <a className="underline" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent('Track my parcel: ' + location.href)}`}>Share on WhatsApp</a>
    </div>}
  </div>)
}
