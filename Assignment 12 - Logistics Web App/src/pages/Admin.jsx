import { useState } from 'react'
import { useShipments } from '../context/ShipmentContext'
import StatusBadge from '../components/StatusBadge'
import { STEPS } from '../components/TrackingStepper'
function Row({ s }) {
  const { dispatch } = useShipments()
  const [status, setStatus] = useState(s.status), [note, setNote] = useState('')
  return (<div className="card space-y-2">
    <div className="flex justify-between"><b>{s.trackingId}</b><StatusBadge status={s.status} /></div>
    <p className="text-sm">{s.sender} ({s.fromCity}) to {s.receiver} ({s.toCity}). {s.weight} kg, {s.type}. Fee PKR {s.price}, COD PKR {s.cod}</p>
    <div className="flex flex-col gap-2 sm:flex-row">
      {s.status !== 'Cancelled' && <>
        <select value={status} onChange={e => setStatus(e.target.value)}>{STEPS.map(x => <option key={x}>{x}</option>)}</select>
        <input placeholder="Short note (shown publicly)" maxLength={80} value={note} onChange={e => setNote(e.target.value)} />
        <button className="btn" onClick={() => { dispatch({ type: 'UPDATE_STATUS', payload: { id: s.id, status, note } }); setNote('') }}>Update</button>
      </>}
      <button className="cursor-pointer text-red-700" onClick={() => confirm('Delete this record permanently?') && dispatch({ type: 'DELETE_SHIPMENT', payload: s.id })}>Delete</button>
    </div>
  </div>)
}
export default function Admin() {
  const { shipments } = useShipments()
  const count = x => shipments.filter(s => s.status === x).length
  const done = shipments.filter(s => s.status === 'Delivered')
  const closed = done.length + count('Cancelled')
  const cards = [['Total', shipments.length], ['Pending', count('Pending')], ['In Transit', count('In Transit')], ['Delivered', done.length],
    ['Revenue (delivered)', 'PKR ' + done.reduce((a, s) => a + s.price, 0)], ['Success rate', closed ? Math.round(done.length / closed * 100) + '%' : 'No data']]
  return (<div className="space-y-4">
    <h1 className="text-2xl font-bold">Admin panel</h1>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{cards.map(([k, v]) => <div key={k} className="card">{k}<b className="block text-2xl">{v}</b></div>)}</div>
    {!shipments.length && <p>No bookings yet.</p>}
    {shipments.map(s => <Row key={s.id} s={s} />)}
  </div>)
}
