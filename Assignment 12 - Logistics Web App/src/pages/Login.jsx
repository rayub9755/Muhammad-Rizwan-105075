import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Login({ isRegister }) {
  const { login, register, error, isLoading } = useAuth()
  const submit = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    isRegister ? register(f) : login(f.email, f.password)
  }
  return (
    <form onSubmit={submit} className="card mx-auto mt-8 max-w-sm space-y-3">
      <h1 className="text-2xl font-bold">{isRegister ? 'Create account' : 'Log in'}</h1>
      {isRegister && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength={6} required />
      {error && <p className="text-red-700">{error}</p>}
      <button className="btn w-full" disabled={isLoading}>{isRegister ? 'Register' : 'Log in'}</button>
      <Link className="block underline" to={isRegister ? '/login' : '/register'}>{isRegister ? 'I already have an account' : 'Create an account'}</Link>
    </form>)
}
