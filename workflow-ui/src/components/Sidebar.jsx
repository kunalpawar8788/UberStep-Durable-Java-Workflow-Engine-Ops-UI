import React from 'react'

function Sidebar({ isOpen, currentPage, onNavigate }) {
  const menuItems = [
    { id: 'uber-ops', label: 'Uber Ride Ops', icon: 'fas fa-rocket' },
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'onboarding', label: 'New Onboarding', icon: 'fas fa-user-plus' },
  ]

  return (
    <div 
      className={`sidebar bg-white shadow-lg ${isOpen ? 'open' : 'closed'}`}
      style={{
        position: 'fixed',
        left: 0,
        top: 60,
        width: isOpen ? '250px' : '0',
        height: 'calc(100vh - 60px)',
        transitions: 'width 0.3s ease',
        overflowY: 'auto',
        zIndex: 999,
        borderRight: isOpen ? '1px solid #e5e7eb' : 'none'
      }}
    >
      <div className="p-3">
        <h6 className="text-muted text-uppercase fw-bold mb-4">Menu</h6>
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-100 text-start btn mb-2 ${
              currentPage === item.id
                ? 'btn-primary'
                : 'btn-light'
            }`}
            style={{
              borderLeft: currentPage === item.id ? '4px solid #667eea' : 'none',
              paddingLeft: currentPage === item.id ? 'calc(0.75rem - 4px)' : '0.75rem'
            }}
          >
            <i className={`${item.icon} me-2`}></i>
            {item.label}
          </button>
        ))}

        <hr className="my-4" />

        <h6 className="text-muted text-uppercase fw-bold mb-3">Statistics</h6>
        <div className="card bg-light border-0 mb-3">
          <div className="card-body p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <small className="text-muted">Active Workflows</small>
              <span className="badge bg-primary">5</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <small className="text-muted">Completed Today</small>
              <span className="badge bg-success">12</span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">Failed</small>
              <span className="badge bg-danger">2</span>
            </div>
          </div>
        </div>

        <div className="card bg-light border-0">
          <div className="card-body p-3">
            <h6 className="card-title mb-2 small">System Status</h6>
            <small className="text-success"><i className="fas fa-check-circle"></i> All Systems OK</small>
            <br />
            <small className="text-muted d-block mt-2">Last check: 5 mins ago</small>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
