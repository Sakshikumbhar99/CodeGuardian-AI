
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      {/* Logo and App Name */}
      <Link to="/" className="text-xl font-bold text-blue-600">
        CodeGuardian AI
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <Link
          to="/profile"
          className="text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          Profile
        </Link>

        <Link
          to="/login"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
