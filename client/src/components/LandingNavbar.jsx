
import { Link } from 'react-router-dom'

function LandingNavbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-800 bg-slate-950 px-8 py-5">
      {/* Brand */}
      <Link to="/" className="text-2xl font-bold tracking-tight text-white">
        CodeGuardian<span className="text-blue-500">AI</span>
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-6">
        <Link
          to="/login"
          className="text-sm font-medium text-gray-300 transition hover:text-white"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Get Started
        </Link>
      </div>
    </nav>
  )
}

export default LandingNavbar
