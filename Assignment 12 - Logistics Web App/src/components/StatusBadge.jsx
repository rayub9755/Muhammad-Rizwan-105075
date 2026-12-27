const colors = { Pending: 'bg-amber-100 text-amber-800', Delivered: 'bg-green-100 text-green-800', Cancelled: 'bg-red-100 text-red-800' }
export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-3 py-1 text-sm ${colors[status] || 'bg-indigo-100 text-indigo-800'}`}>{status}</span>
}
