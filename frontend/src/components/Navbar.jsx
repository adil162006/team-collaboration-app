import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout, token } = useAuth()
  const navigate = useNavigate()
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container py-3 flex items-center justify-between">
        <Link to={token ? '/' : '/login'} className="font-semibold text-lg">TeamCollab</Link>
        <div className="flex items-center gap-3">
          {token ? (
            <>
              <span className="text-sm text-gray-600">{user?.name}</span>
              <button className="btn-secondary" onClick={() => { logout(); navigate('/login') }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/signup" className="btn">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

