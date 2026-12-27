import { createContext, useContext, useEffect, useReducer } from 'react'
import { getShipments, saveShipments } from '../services/localStorage'
const Ctx = createContext()
const stamp = (status, note) => ({ status, note, at: new Date().toISOString() })
const change = (state, id, status, note) => ({ ...state, shipments: state.shipments.map(s =>
  s.id === id ? { ...s, status, history: [...s.history, stamp(status, note)] } : s) })
function reducer(state, { type, payload }) {
  switch (type) {
    case 'SET_SHIPMENTS': return { ...state, shipments: payload, isLoading: false }
    case 'ADD_SHIPMENT': return { ...state, shipments: [{ ...payload, history: [stamp('Pending', 'Booking received')] }, ...state.shipments] }
    case 'UPDATE_STATUS': return change(state, payload.id, payload.status, payload.note)
    case 'CANCEL_SHIPMENT':
      return state.shipments.find(s => s.id === payload)?.status === 'Pending' ? change(state, payload, 'Cancelled', 'Cancelled by customer') : state
    case 'DELETE_SHIPMENT': return { ...state, shipments: state.shipments.filter(s => s.id !== payload) }
    case 'SET_FILTER': return { ...state, ...payload }
    default: return state
  }
}
export function ShipmentProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({ shipments: getShipments(), filterStatus: 'All', searchQuery: '', isLoading: false }))
  useEffect(() => saveShipments(state.shipments), [state.shipments])
  useEffect(() => {
    const sync = e => e.key === 'shipments' && dispatch({ type: 'SET_SHIPMENTS', payload: getShipments() })
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  return <Ctx.Provider value={{ ...state, dispatch }}>{children}</Ctx.Provider>
}
export const useShipments = () => useContext(Ctx)
