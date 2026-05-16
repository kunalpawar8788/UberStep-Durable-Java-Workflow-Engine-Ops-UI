import React from 'react'

function StepTimeline({ steps }) {
  return (
    <div className="timeline">
      {steps.map((step, index) => (
        <div key={step.id} className={`timeline-item ${step.status.toLowerCase()}`}>
          <div className="d-flex justify-content-between align-items-start">
            <div className="flex-grow-1">
              <h6 className="mb-1">
                <strong>{step.name}</strong>
                <span className={`badge badge-status ms-2 badge-${step.status.toLowerCase()}`}>
                  {step.status}
                </span>
              </h6>
              <small className="text-muted d-block mb-2">{step.description}</small>
              {step.duration && (
                <small className="text-muted">
                  <i className="fas fa-hourglass-end me-1"></i>
                  {step.duration}ms
                </small>
              )}
            </div>
            <span className="ms-3">
              {step.status === 'Completed' && <i className="fas fa-check text-success fa-lg"></i>}
              {step.status === 'In Progress' && <i className="fas fa-spinner fa-spin text-primary fa-lg"></i>}
              {step.status === 'Pending' && <i className="fas fa-circle text-muted fa-lg" style={{ opacity: 0.3 }}></i>}
              {step.status === 'Failed' && <i className="fas fa-times text-danger fa-lg"></i>}
            </span>
          </div>
          {step.details && (
            <div className="mt-2 p-2 bg-light rounded small">
              <code>{step.details}</code>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default StepTimeline
