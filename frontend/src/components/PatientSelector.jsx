import React from 'react';

function PatientSelector({ patients, selectedPatient, onSelectPatient }) {
  return (
    <section className="patient-selection">
      <h2>Select Patient</h2>
      <div className="patient-cards">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className={`patient-card ${selectedPatient?.id === patient.id ? 'active' : ''}`}
            onClick={() => onSelectPatient(patient.id)}
          >
            <img
              src={patient.photo}
              alt={patient.fullName}
              className="patient-avatar"
            />
            <div className="patient-info">
              <h3>{patient.fullName}</h3>
              <p>{patient.age} years • {patient.diagnosedConditions[0]}</p>
            </div>
            <span className={`patient-badge ${patient.riskLevel.toLowerCase()}`}>
              {patient.riskLevel}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PatientSelector;
