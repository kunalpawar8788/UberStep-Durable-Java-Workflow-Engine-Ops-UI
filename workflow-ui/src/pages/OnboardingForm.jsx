import React, { useState } from 'react'

function OnboardingForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    employeeName: '',
    email: '',
    department: '',
    position: '',
    startDate: '',
    manager: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [newWorkflowId, setNewWorkflowId] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      const workflowId = `WF-${Math.floor(Math.random() * 10000).toString().padStart(3, '0')}`
      setNewWorkflowId(workflowId)
      setSubmitted(true)
      setSubmitting(false)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card bg-white shadow-lg border-0">
            <div className="card-body text-center py-5">
              <div className="mb-4">
                <i className="fas fa-check-circle text-success" style={{ fontSize: '4rem' }}></i>
              </div>
              <h4 className="mb-2">Onboarding Workflow Created!</h4>
              <p className="text-muted mb-4">
                The employee onboarding workflow has been successfully initiated.
              </p>
              
              <div className="bg-light p-4 rounded mb-4">
                <small className="text-muted d-block">Workflow ID</small>
                <h5 className="mb-0 font-monospace">{newWorkflowId}</h5>
              </div>

              <div className="bg-light p-4 rounded text-start mb-4">
                <h6 className="mb-3">Employee Details</h6>
                <small className="d-block mb-2">
                  <strong>Name:</strong> {formData.employeeName}
                </small>
                <small className="d-block mb-2">
                  <strong>Email:</strong> {formData.email}
                </small>
                <small className="d-block mb-2">
                  <strong>Department:</strong> {formData.department}
                </small>
                <small className="d-block mb-2">
                  <strong>Position:</strong> {formData.position}
                </small>
                <small className="d-block">
                  <strong>Start Date:</strong> {formData.startDate}
                </small>
              </div>

              <div className="alert alert-info mb-4">
                <i className="fas fa-info-circle me-2"></i>
                The system will now automatically provision all necessary resources and send notifications to the relevant teams.
              </div>

              <button 
                className="btn btn-primary me-2"
                onClick={onSuccess}
              >
                <i className="fas fa-arrow-left me-2"></i>Back to Dashboard
              </button>
              <button 
                className="btn btn-outline-primary"
                onClick={() => setSubmitted(false)}
              >
                <i className="fas fa-plus me-2"></i>Add Another
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card bg-white shadow-lg border-0">
          <div className="card-header bg-gradient p-4" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}>
            <h4 className="text-white mb-0">
              <i className="fas fa-user-plus me-2"></i>
              New Employee Onboarding
            </h4>
          </div>

          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Employee Name */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Employee Name *</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Email *</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john.doe@company.com"
                    required
                  />
                </div>

                {/* Department */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Department *</label>
                  <select
                    className="form-select form-select-lg"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="HR">Human Resources</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>

                {/* Position */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Position *</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    placeholder="Senior Developer"
                    required
                  />
                </div>

                {/* Start Date */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Start Date *</label>
                  <input
                    type="date"
                    className="form-control form-control-lg"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                {/* Manager */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Manager/Approver *</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="manager"
                    value={formData.manager}
                    onChange={handleInputChange}
                    placeholder="Manager Name"
                    required
                  />
                </div>
              </div>

              {/* Info Box */}
              <div className="alert alert-light border mt-4">
                <h6 className="mb-2">
                  <i className="fas fa-clipboard-list me-2 text-primary"></i>
                  Automated Steps:
                </h6>
                <ul className="mb-0 small">
                  <li>Create employee record in HR system</li>
                  <li>Provision laptop and equipment (parallel)</li>
                  <li>Grant system access and create accounts (parallel)</li>
                  <li>Send welcome email with onboarding materials</li>
                  <li>Schedule orientation meeting</li>
                </ul>
              </div>

              {/* Buttons */}
              <div className="d-flex gap-2 mt-4">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg flex-grow-1"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Creating Workflow...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check me-2"></i>
                      Start Onboarding
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg"
                  onClick={onSuccess}
                >
                  <i className="fas fa-times me-2"></i>Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingForm
