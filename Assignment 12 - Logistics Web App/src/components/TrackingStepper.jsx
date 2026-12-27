export const STEPS = ['Pending', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']
export default function TrackingStepper({ status }) {
  if (status === 'Cancelled') return <p className="text-red-700">This shipment was cancelled.</p>
  const now = STEPS.indexOf(status)
  return (
    <ol className="flex flex-col gap-2 sm:flex-row">
      {STEPS.map((s, i) => <li key={s} className={`flex-1 border-l-4 pl-2 text-sm sm:border-l-0 sm:border-t-4 sm:pl-0 sm:pt-2 ${i <= now ? 'border-indigo-700 font-semibold' : 'border-slate-200 text-slate-400'}`}>{s}</li>)}
    </ol>)
}
