import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import WorkflowDetail from './pages/WorkflowDetail'
import OnboardingForm from './pages/OnboardingForm'
import UberRideOpsDashboard from './pages/UberRideOpsDashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('uber-ops')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)

  const handleSelectWorkflow = (workflowId) => {
    setSelectedWorkflow(workflowId)
    setCurrentPage('workflow-detail')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'uber-ops':
        return <UberRideOpsDashboard />
      case 'dashboard':
        return <Dashboard onSelectWorkflow={handleSelectWorkflow} />
      case 'workflow-detail':
        return <WorkflowDetail workflowId={selectedWorkflow} />
      case 'onboarding':
        return <OnboardingForm onSuccess={() => setCurrentPage('dashboard')} />
      default:
        return <UberRideOpsDashboard />
    }
  }

  if (currentPage === 'uber-ops') {
    return renderPage()
  }

  return (
    <div className="app-container">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="d-flex" style={{ marginTop: '60px' }}>
        <Sidebar 
          isOpen={sidebarOpen} 
          currentPage={currentPage}
          onNavigate={(page) => setCurrentPage(page)}
        />
        <main 
          className="flex-grow-1 p-4"
          style={{ 
            marginLeft: sidebarOpen ? '250px' : '0',
            transition: 'margin-left 0.3s ease'
          }}
        >
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App
