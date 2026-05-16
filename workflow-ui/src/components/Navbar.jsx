import React from 'react'

function Navbar({ onToggleSidebar }) {
  return (
    <nav className="navbar navbar-dark bg-dark fixed-top shadow-lg" style={{ zIndex: 1000 }}>
      <div className="container-fluid">
        <div className="d-flex align-items-center gap-3">
          <button 
            className="btn btn-outline-light"
            onClick={onToggleSidebar}
            title="Toggle Sidebar"
          >
            <i className="fas fa-bars"></i>
          </button>
          <span className="navbar-brand mb-0 h1">
            <i className="fas fa-cogs me-2" style={{ color: '#667eea' }}></i>
            <strong>Durable Workflow Engine</strong>
          </span>
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <span className="text-light">
            <i className="fas fa-circle" style={{ color: '#10b981', fontSize: '0.6rem' }}></i>
            {' '}System Online
          </span>
          <div className="dropdown">
            <button 
              className="btn btn-dark dropdown-toggle"
              id="userDropdown"
              data-bs-toggle="dropdown"
            >
              <i className="fas fa-user-circle"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
              <li><a className="dropdown-item" href="#"><i className="fas fa-user"></i> Profile</a></li>
              <li><a className="dropdown-item" href="#"><i className="fas fa-cog"></i> Settings</a></li>
              <li><hr className="dropdown-divider" /></li>
              <li><a className="dropdown-item" href="#"><i className="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
