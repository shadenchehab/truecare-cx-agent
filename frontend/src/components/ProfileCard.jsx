import React from 'react';

function ProfileCard({ patient }) {
  const activeConditions = patient.medicalHistory.diagnosedConditions.filter(
    c => c.status === 'active'
  );

  return (
    <div className="card profile-card">
      <div className="card-body">
        <div className="profile-header">
          <img
            src={patient.photo}
            alt={patient.fullName}
            className="profile-avatar"
          />
          <h2>{patient.fullName}</h2>
          <p className="patient-id">ID: {patient.mrn}</p>
        </div>

        <div className="profile-details">
          <div className="detail-row">
            <span className="detail-label">Age</span>
            <span className="detail-value">{patient.age} years</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Date of Birth</span>
            <span className="detail-value">
              {new Date(patient.dateOfBirth).toLocaleDateString()}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{patient.gender}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{patient.contact.phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Primary Doctor</span>
            <span className="detail-value">{patient.primaryCarePhysician.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Insurance</span>
            <span className="detail-value">{patient.insurance.provider}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Next Appointment</span>
            <span className="detail-value">
              {new Date(patient.nextAppointment).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="conditions-list">
          {activeConditions.map((condition, index) => (
            <span 
              key={index} 
              className={`condition-tag ${condition.severity === 'moderate' ? 'warning' : ''}`}
            >
              {condition.condition}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
