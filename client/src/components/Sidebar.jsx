
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Projects', path: '/projects' },
  { name: 'Code Review', path: '/review' },
  { name: 'Review History', path: '/history' },
  { name: 'Profile', path: '/profile' },
]

function Sidebar() {
  return (
    <aside className="min-h-screen w-64 border-r border-gray-200 bg-white p-5">
      <h2 className="mb-6 text-lg font-semibold text-gray-800">
        Workspace
      </h2>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
