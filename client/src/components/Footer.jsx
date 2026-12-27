
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-slate-950 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

        {/* Brand */}
        <div>
          <Link to="/" className="text-xl font-bold text-white">
            CodeGuardian<span className="text-blue-500">AI</span>
          </Link>

          <p className="mt-2 text-sm text-gray-500">
            Write Better Code. Build With Confidence.
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>

          <Link to="/login" className="transition hover:text-white">
            Login
          </Link>

          <Link to="/register" className="transition hover:text-white">
            Get Started
          </Link>
        </div>

      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-gray-800 pt-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} CodeGuardian AI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
