import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-4 py-2 font-medium transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'bg-white text-gray-700 hover:bg-gray-100'
    }`

  return (
    <nav className="mb-8 flex items-center justify-between rounded-2xl bg-gray-100 p-4 shadow-sm">
      <h1 className="text-xl font-bold text-gray-800">Inventory Manager</h1>

      <div className="flex gap-3">
        <NavLink to="/" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/products" className={linkClass}>
          Products
        </NavLink>
      </div>
    </nav>
  )
}