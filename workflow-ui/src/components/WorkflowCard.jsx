import React from 'react'

function WorkflowCard({ workflow, onSelect }) {
  const getStatusColor = (status) => {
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

  const getProgressPercentage = (workflow) => {
    if (!workflow.steps || workflow.steps.length === 0) return 0
    const completed = workflow.steps.filter(s => s.status === 'Completed').length
    return (completed / workflow.steps.length) * 100
  }

  return (
    <div 
      className="card card-hover shadow-sm mb-3"
      onClick={() => onSelect(workflow.id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="card-title mb-1">{workflow.name}</h5>
            <small className="text-muted">ID: {workflow.id}</small>
          </div>
          <span className={`badge bg-${getStatusColor(workflow.status)}`}>
            {workflow.status}
          </span>
        </div>

        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="text-muted">Progress</small>
            <small className="fw-bold">{getProgressPercentage(workflow).toFixed(0)}%</small>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div 
              className={`progress-bar bg-${getStatusColor(workflow.status)}`}
              role="progressbar"
              style={{ width: `${getProgressPercentage(workflow)}%` }}
            ></div>
          </div>
        </div>

        <div className="row g-2 mb-3">
          <div className="col-4 text-center">
            <small className="text-muted d-block">Steps</small>
            <strong>{workflow.steps?.length || 0}</strong>
          </div>
          <div className="col-4 text-center">
            <small className="text-muted d-block">Started</small>
            <strong className="small">{workflow.startTime}</strong>
          </div>
          <div className="col-4 text-center">
            <small className="text-muted d-block">Duration</small>
            <strong className="small">{workflow.duration || '-'}</strong>
          </div>
        </div>

        <small className="text-muted d-block">
          <i className="fas fa-user me-1"></i>{workflow.assignee || 'Admin'}
        </small>
      </div>
    </div>
  )
}

export default WorkflowCard
