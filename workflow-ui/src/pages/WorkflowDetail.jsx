import React, { useState, useEffect } from 'react'
import StepTimeline from '../components/StepTimeline'

function WorkflowDetail({ workflowId }) {
  const [workflow, setWorkflow] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockWorkflowDetail = {
      id: 'WF-001',
      name: 'Employee Onboarding - John Doe',
      status: 'In Progress',
      description: 'Complete onboarding process for new employee',
      assignee: 'HR Manager',
      startTime: '2026-03-31 09:30:00',
      estimatedEndTime: '2026-03-31 10:00:00',
      employee: {
        name: 'John Doe',
        email: 'john.doe@company.com',
        department: 'Engineering',
        position: 'Senior Developer',
        startDate: '2026-04-01'
      },
      steps: [
        {
          id: '1',
          name: 'Create Employee Record',
          description: 'Create employee entry in HR system',
          status: 'Completed',
          duration: 245,
          details: 'Employee ID: EMP-20260331-001'
        },
        {
          id: '2',
          name: 'Provision Laptop',
          description: 'Allocate and configure laptop for new employee',
          status: 'In Progress',
          duration: null,
          details: 'Laptop ID: LT-4521, currently configuring...'
        },
        {
          id: '3',
          name: 'Grant System Access',
          description: 'Provision system access and create user accounts',
          status: 'Pending',
          duration: null,
          details: null
        },
        {
          id: '4',
          name: 'Send Welcome Email',
          description: 'Send welcome package and onboarding materials',
          status: 'Pending',
          duration: null,
          details: null
        }
      ],
      logs: [
        { timestamp: '09:30:15', level: 'INFO', message: 'Workflow started' },
        { timestamp: '09:30:42', level: 'INFO', message: 'Step 1: Create employee record COMPLETED' },
        { timestamp: '09:31:00', level: 'INFO', message: 'Step 2: Provision laptop IN_PROGRESS' },
        { timestamp: '09:31:30', level: 'DEBUG', message: 'Configuring laptop settings...' },
      ]
    }

    setTimeout(() => {
      setWorkflow(mockWorkflowDetail)
      setLoading(false)
    }, 500)
  }, [workflowId])

  const getStatusBadgeClass = (status) => {
    switch(status.toLowerCase()) {
      case 'completed':
        return 'success'
      case 'in progress':
        return 'primary'
      case 'failed':
        return 'danger'
      default:
        return 'warning'
    }
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="section-header">{workflow?.name}</h2>
      </div>

      <div className="row g-3 mb-4">
        {/* Workflow Info Card */}
        <div className="col-lg-4">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-header bg-light border-0">
              <h6 className="mb-0">Workflow Info</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <small className="text-muted d-block">Status</small>
                <span className={`badge bg-${getStatusBadgeClass(workflow?.status)}`}>
                  {workflow?.status}
                </span>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Assigned To</small>
                <strong>{workflow?.assignee}</strong>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Started</small>
                <strong>{workflow?.startTime}</strong>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Est. Completion</small>
                <strong>{workflow?.estimatedEndTime}</strong>
              </div>
              <hr />
              <div>
                <small className="text-muted d-block mb-2">Progress</small>
                <div className="progress" style={{ height: '10px' }}>
                  <div 
                    className={`progress-bar bg-${getStatusBadgeClass(workflow?.status)}`}
                    role="progressbar"
                    style={{ width: '60%' }}
                  ></div>
                </div>
                <small className="text-muted">3 of 4 steps completed</small>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Info Card */}
        <div className="col-lg-4">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-header bg-light border-0">
              <h6 className="mb-0">Employee Details</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <small className="text-muted d-block">Name</small>
                <strong>{workflow?.employee?.name}</strong>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Email</small>
                <strong className="small">{workflow?.employee?.email}</strong>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Department</small>
                <strong>{workflow?.employee?.department}</strong>
              </div>
              <div className="mb-3">
                <small className="text-muted d-block">Position</small>
                <strong>{workflow?.employee?.position}</strong>
              </div>
              <div>
                <small className="text-muted d-block">Start Date</small>
                <strong>{workflow?.employee?.startDate}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-lg-4">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-header bg-light border-0">
              <h6 className="mb-0">Actions</h6>
            </div>
            <div className="card-body">
              <button className="btn btn-primary w-100 mb-2">
                <i className="fas fa-play me-1"></i> Resume
              </button>
              <button className="btn btn-warning w-100 mb-2">
                <i className="fas fa-pause me-1"></i> Pause
              </button>
              <button className="btn btn-danger w-100 mb-2">
                <i className="fas fa-stop me-1"></i> Cancel
              </button>
              <button className="btn btn-info w-100">
                <i className="fas fa-refresh me-1"></i> Retry Failed
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Steps Timeline */}
      <div className="card bg-white shadow-sm border-0 mb-4">
        <div className="card-header bg-light border-0">
          <h6 className="mb-0">Execution Steps</h6>
        </div>
        <div className="card-body">
          <StepTimeline steps={workflow?.steps || []} />
        </div>
      </div>

      {/* Logs */}
      <div className="card bg-white shadow-sm border-0">
        <div className="card-header bg-light border-0">
          <h6 className="mb-0">Activity Logs</h6>
        </div>
        <div className="card-body">
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {workflow?.logs?.map((log, index) => (
              <div key={index} className="d-flex mb-3 pb-3 border-bottom" style={{ fontSize: '0.9rem' }}>
                <span className="badge me-2" style={{ background: '#f3f4f6', color: '#6b7280' }}>
                  {log.timestamp}
                </span>
                <span className={`badge me-2 bg-${log.level === 'ERROR' ? 'danger' : log.level === 'WARN' ? 'warning' : 'info'}`}>
                  {log.level}
                </span>
                <span className="text-muted flex-grow-1">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkflowDetail
