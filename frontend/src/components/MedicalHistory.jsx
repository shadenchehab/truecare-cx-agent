import React from 'react';

function MedicalHistory({ history, temperament, emergencyContacts }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>📋 Medical History & Background</h3>
      </div>
      <div className="card-body">
        {/* Emergency Contacts */}
        <div className="history-section">
          <h4>🚨 Emergency Contacts</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {emergencyContacts.map((contact, idx) => (
              <div key={idx} className="emergency-contact">
                <div className="emergency-icon">☎️</div>
                <div className="emergency-info">
                  <h4>{contact.name} ({contact.relationship})</h4>
                  <p>{contact.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Temperament */}
        <div className="history-section">
          <h4>😊 Patient Temperament</h4>
          <div className="temperament-card">
            <h4>{temperament.mood}</h4>
            <p><strong>Demeanor:</strong> {temperament.demeanor}</p>
            <p><strong>Stress Response:</strong> {temperament.stressResponse}</p>
            <p style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>{temperament.notes}</p>
          </div>
        </div>

        {/* Diagnosed Conditions */}
        <div className="history-section">
          <h4>🏥 Diagnosed Conditions</h4>
          <div className="history-list">
            {history.diagnosedConditions.map((condition, idx) => (
              <div key={idx} className="history-item" style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong>{condition.condition}</strong>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                    Diagnosed: {new Date(condition.diagnosedDate).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '999px',
                    background: condition.status === 'active' ? '#fef3c7' : '#d1fae5',
                    color: condition.status === 'active' ? '#b45309' : '#059669'
                  }}>
                    {condition.status}
                  </span>
                  <span style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '999px',
                    background: condition.severity === 'moderate' ? '#fee2e2' : '#e0e7ff',
                    color: condition.severity === 'moderate' ? '#b91c1c' : '#4338ca'
                  }}>
                    {condition.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medications */}
        <div className="history-section">
          <h4>💊 Current Medications</h4>
          <div className="history-list">
            {history.medications.map((med, idx) => (
              <div key={idx} className="medication-item">
                <div>
                  <span className="medication-name">{med.name}</span>
                  <span className="medication-dosage"> - {med.dosage}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>{med.frequency}</p>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>{med.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div className="history-section">
          <h4>⚠️ Allergies</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {history.allergies.map((allergy, idx) => (
              <span key={idx} style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                background: allergy.severity === 'severe' ? '#fee2e2' : '#fef3c7',
                color: allergy.severity === 'severe' ? '#b91c1c' : '#92400e',
                fontSize: '0.875rem'
              }}>
                <strong>{allergy.allergen}</strong> - {allergy.reaction}
              </span>
            ))}
          </div>
        </div>

        {/* Surgical History */}
        <div className="history-section">
          <h4>🔪 Surgical History</h4>
          <div className="history-list">
            {history.surgicalHistory.map((surgery, idx) => (
              <div key={idx} className="history-item">
                <strong>{surgery.procedure}</strong>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                  {new Date(surgery.date).toLocaleDateString()} • {surgery.hospital}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Past Medical History */}
        <div className="history-section">
          <h4>📜 Past Medical History</h4>
          <div className="history-list">
            {history.pastMedicalHistory.map((item, idx) => (
              <div key={idx} className="history-item">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MedicalHistory;
