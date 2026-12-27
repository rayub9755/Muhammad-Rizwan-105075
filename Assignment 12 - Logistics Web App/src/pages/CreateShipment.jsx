import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShipments } from '../context/ShipmentContext'
import { calculatePrice } from '../utils/priceCalculator'
import { generateTrackingId } from '../utils/generateTrackingId'
const fields = [['sender', 'Sender name'], ['senderPhone', 'Sender phone'], ['fromCity', 'Pickup city'], ['pickup', 'Pickup address'],
  ['receiver', 'Receiver name'], ['receiverPhone', 'Receiver phone'], ['toCity', 'Delivery city'], ['dropoff', 'Delivery address']]
export default function CreateShipment() {
  const { user } = useAuth(), { shipments, dispatch } = useShipments(), go = useNavigate()
  const [f, setF] = useState({ weight: 1, type: 'Standard', category: 'Documents', cod: '' })
  const price = calculatePrice(Number(f.weight), f.type)
  const bind = name => ({ name, value: f[name] || '', onChange: e => setF({ ...f, [name]: e.target.value }) })
  const submit = e => {
    e.preventDefault()
    dispatch({ type: 'ADD_SHIPMENT', payload: { ...f, price, cod: Number(f.cod), id: crypto.randomUUID(), userId: user.id, trackingId: generateTrackingId(shipments), status: 'Pending' } })
    dispatch({ type: 'SET_FILTER', payload: { filterStatus: 'All', searchQuery: '' } })
    go('/dashboard')
  }
  return (
    <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2">
      <h1 className="text-2xl font-bold sm:col-span-2">Book a shipment</h1>
      {fields.map(([n, label]) => <label key={n}>{label}<input required {...bind(n)} /></label>)}
      <label>Weight (kg)<input type="number" min="0.1" step="0.1" required {...bind('weight')} /></label>
      <label>Category<select {...bind('category')}>{['Documents', 'Electronics', 'Clothing', 'Fragile', 'Other'].map(o => <option key={o}>{o}</option>)}</select></label>
      <label>Delivery type<select {...bind('type')}><option>Standard</option><option>Express</option></select></label>
      <label>Cash to collect (PKR, optional)<input type="number" min="0" {...bind('cod')} /></label>
      <p className="text-xl font-bold">Delivery fee: PKR {price}</p>
      <button className="btn">Book shipment</button>
    </form>)
}
