import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShipments } from '../context/ShipmentContext'
import StatusBadge from '../components/StatusBadge'
import { STEPS } from '../components/TrackingStepper'
export default function Dashboard() {
  const { user } = useAuth(), { shipments, filterStatus, searchQuery, dispatch } = useShipments()
  const mine = shipments.filter(s => s.userId === user.id)
  const list = mine.filter(s => (filterStatus === 'All' || s.status === filterStatus) && `${s.trackingId} ${s.receiver}`.toLowerCase().includes(searchQuery.toLowerCase()))
  const set = payload => dispatch({ type: 'SET_FILTER', payload })
  const stats = [['Active', mine.filter(s => !['Delivered', 'Cancelled'].includes(s.status)).length],
    ['Delivery fees', 'PKR ' + mine.filter(s => s.status !== 'Cancelled').reduce((a, s) => a + s.price, 0)],
    ['COD awaiting delivery', 'PKR ' + mine.filter(s => !['Delivered', 'Cancelled'].includes(s.status)).reduce((a, s) => a + s.cod, 0)]]
  return (<div className="space-y-4">
    <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Your shipments</h1><Link className="btn" to="/dashboard/new">Book a shipment</Link></div>
    <div className="grid gap-3 sm:grid-cols-3">{stats.map(([k, v]) => <div key={k} className="card">{k}<b className="block text-2xl">{v}</b></div>)}</div>
    <div className="flex flex-col gap-2 sm:flex-row">
      <input placeholder="Search ID or receiver" value={searchQuery} onChange={e => set({ searchQuery: e.target.value })} />
      <select value={filterStatus} onChange={e => set({ filterStatus: e.target.value })}>{['All', ...STEPS, 'Cancelled'].map(s => <option key={s}>{s}</option>)}</select>
    </div>
    {!list.length && <p>No shipments to show. Book one or change the filter.</p>}
    {list.map(s => <div key={s.id} className="card flex flex-wrap items-center gap-3">
      <div className="mr-auto"><Link className="font-bold underline" to={'/track/' + s.trackingId}>{s.trackingId}</Link><p className="text-sm">To {s.receiver}, {s.toCity}. PKR {s.price}</p></div>
      <StatusBadge status={s.status} />
      {s.status === 'Pending' && <button className="cursor-pointer text-red-700" onClick={() => confirm('Cancel this shipment?') && dispatch({ type: 'CANCEL_SHIPMENT', payload: s.id })}>Cancel</button>}
    </div>)}
  </div>)
}
