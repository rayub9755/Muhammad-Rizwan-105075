import { createContext, useContext, useReducer } from 'react'
import * as db from '../services/localStorage'
const Ctx = createContext()
function reducer(state, { type, payload }) {
  switch (type) {
    case 'LOGIN_START': return { ...state, isLoading: true, error: null }
    case 'LOGIN_SUCCESS': return { user: payload, isAuthenticated: true, isLoading: false, error: null }
    case 'LOGIN_FAILURE': return { ...state, isLoading: false, error: payload }
    case 'LOGOUT': return { user: null, isAuthenticated: false, isLoading: false, error: null }
    default: return state
  }
}
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    const user = db.getSession()
    return { user, isAuthenticated: !!user, isLoading: false, error: null }
  })
  const run = fn => {
    dispatch({ type: 'LOGIN_START' })
    try { dispatch({ type: 'LOGIN_SUCCESS', payload: fn() }) }
    catch (e) { dispatch({ type: 'LOGIN_FAILURE', payload: e.message }) }
  }
  const value = { ...state,
    login: (email, password) => run(() => db.loginUser(email, password)),
    register: data => run(() => db.registerUser(data)),
    logout: () => { db.logoutUser(); dispatch({ type: 'LOGOUT' }) } }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
