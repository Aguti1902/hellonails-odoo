import { Menu, Bell, Settings, User } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="nav-btn menu-btn">
          <Menu size={20} />
        </button>
        <div className="nav-logo">
          <img src="/Logo.png" alt="Hello Nails" className="nav-logo-img" />
        </div>
      </div>

      <div className="navbar-right">
        <button className="nav-btn notification-btn">
          <Bell size={18} />
          <span className="notification-badge">2</span>
        </button>
        <button className="nav-btn">
          <Settings size={18} />
        </button>
        <div className="nav-user">
          <span className="nav-user-name">My Company</span>
          <div className="nav-avatar">
            <User size={16} />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
