import React, { useState, useEffect } from 'react'
import WorkflowCard from '../components/WorkflowCard'

function Dashboard({ onSelectWorkflow }) {
  const [workflows, setWorkflows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockWorkflows = [
      {
        id: 'WF-001',
        name: 'Employee Onboarding - John Doe',
        status: 'In Progress',
        assignee: 'HR Manager',
        startTime: '2026-03-31 09:30',
        duration: '15 mins',
        steps: [
          { id: 1, name: 'Create Employee Record', status: 'Completed', duration: 245 },
          { id: 2, name: 'Provision Laptop', status: 'In Progress', duration: null },
          { id: 3, name: 'Grant System Access', status: 'Pending', duration: null },
          { id: 4, name: 'Send Welcome Email', status: 'Pending', duration: null }
        ]
      },
      {
        id: 'WF-002',
        name: 'Employee Onboarding - Jane Smith',
        status: 'Completed',
        assignee: 'HR Manager',
        startTime: '2026-03-31 08:00',
        duration: '22 mins',
        steps: [
          { id: 1, name: 'Create Employee Record', status: 'Completed', duration: 198 },
          { id: 2, name: 'Provision Laptop', status: 'Completed', duration: 567 },
          { id: 3, name: 'Grant System Access', status: 'Completed', duration: 432 },
          { id: 4, name: 'Send Welcome Email', status: 'Completed', duration: 123 }
        ]
      },
      {
        id: 'WF-003',
        name: 'Employee Onboarding - Mike Johnson',
        status: 'Failed',
        assignee: 'HR Manager',
        startTime: '2026-03-31 10:45',
        duration: '8 mins',
        steps: [
          { id: 1, name: 'Create Employee Record', status: 'Completed', duration: 256 },
          { id: 2, name: 'Provision Laptop', status: 'Failed', duration: 145 },
        ]
      },
      {
        id: 'WF-004',
        name: 'Employee Onboarding - Sarah Wilson',
        status: 'In Progress',
        assignee: 'HR Team',
        startTime: '2026-03-31 11:00',
        duration: '5 mins',
        steps: [
          { id: 1, name: 'Create Employee Record', status: 'Completed', duration: 223 },
          { id: 2, name: 'Provision Laptop', status: 'In Progress', duration: null },
        ]
      },
      {
        id: 'WF-005',
        name: 'Employee Onboarding - Robert Brown',
        status: 'Completed',
        assignee: 'HR Manager',
        startTime: '2026-03-31 07:15',
        duration: '19 mins',
        steps: [
          { id: 1, name: 'Create Employee Record', status: 'Completed', duration: 267 },
          { id: 2, name: 'Provision Laptop', status: 'Completed', duration: 512 },
          { id: 3, name: 'Grant System Access', status: 'Completed', duration: 389 },
          { id: 4, name: 'Send Welcome Email', status: 'Completed', duration: 156 }
        ]
      }
    ]

    setTimeout(() => {
      setWorkflows(mockWorkflows)
      setLoading(false)
    }, 500)
  }, [])

  const activeCount = workflows.filter(w => w.status === 'In Progress').length
  const completedCount = workflows.filter(w => w.status === 'Completed').length
  const failedCount = workflows.filter(w => w.status === 'Failed').length

  return (
    <div>
      <div className="section-header">
        Dashboard
      </div>

      {/* Stats Row */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted d-block">Active</small>
                  <h4 className="mb-0 mt-2">{activeCount}</h4>
                </div>
                <i className="fas fa-spinner fa-spin fa-2x text-primary opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted d-block">Completed</small>
                  <h4 className="mb-0 mt-2">{completedCount}</h4>
                </div>
                <i className="fas fa-check fa-2x text-success opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted d-block">Failed</small>
                  <h4 className="mb-0 mt-2">{failedCount}</h4>
                </div>
                <i className="fas fa-exclamation-circle fa-2x text-danger opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted d-block">Total</small>
                  <h4 className="mb-0 mt-2">{workflows.length}</h4>
                </div>
                <i className="fas fa-tasks fa-2x text-info opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workflows List */}
      <div className="card bg-white shadow-sm border-0">
        <div className="card-header bg-light border-0 py-3">
          <h6 className="mb-0">
            <i className="fas fa-list me-2"></i>
            Active Workflows
          </h6>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : workflows.length === 0 ? (
            <div className="text-center text-muted py-5">
              <i className="fas fa-inbox fa-3x opacity-25 mb-3 d-block"></i>
              <p>No workflows found</p>
            </div>
          ) : (
            <div className="row g-3">
              {workflows.map(workflow => (
                <div key={workflow.id} className="col-md-6 col-lg-4">
                  <WorkflowCard 
                    workflow={workflow}
                    onSelect={onSelectWorkflow}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
