import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <nav className="flex flex-wrap items-center gap-4 bg-indigo-950 px-4 py-3 text-white">
      <Link to="/" className="mr-auto text-xl font-black italic text-amber-300">SwiftDrop</Link>
      <Link to="/track">Track</Link>
      {user ? <>
        <Link to="/dashboard">Dashboard</Link>
        {user.role === 'admin' && <Link to="/admin">Admin</Link>}
        <button onClick={logout} className="cursor-pointer">Log out</button>
      </> : <><Link to="/login">Log in</Link><Link to="/register">Register</Link></>}
    </nav>)
}
