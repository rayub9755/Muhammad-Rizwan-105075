const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const demo = [
  { id: 'u1', name: 'Admin', email: 'admin@swiftdrop.pk', password: 'admin123', role: 'admin' },
  { id: 'u2', name: 'Demo Customer', email: 'customer@swiftdrop.pk', password: 'customer123', role: 'customer' },
]
if (!read('users')) write('users', demo)
const safe = ({ password, ...u }) => u

export const getSession = () => read('session', null)
export const logoutUser = () => localStorage.removeItem('session')
export function loginUser(email, password) {
  const u = read('users', []).find(u => u.email === email.trim().toLowerCase() && u.password === password)
  if (!u) throw new Error('Email or password is incorrect.')
  write('session', safe(u)); return safe(u)
}
export function registerUser({ name, email, password }) {
  const users = read('users', []), mail = email.trim().toLowerCase()
  if (users.some(u => u.email === mail)) throw new Error('This email is already registered. Log in instead.')
  write('users', [...users, { id: crypto.randomUUID(), name, email: mail, password, role: 'customer' }])
  return loginUser(mail, password)
}
export const getShipments = () => read('shipments', [])
export const saveShipments = s => write('shipments', s)
