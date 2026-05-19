import React from 'react';

const protocolIcons = {
  bloodPressure: '🩸',
  bloodGlucose: '🍬',
  weight: '⚖️',
  sleep: '😴',
  temperature: '🌡️'
};

function MonitoringProtocol({ protocol }) {
  const protocols = [
    {
      key: 'bloodPressure',
      title: 'Blood Pressure Monitoring',
      ...protocol.bloodPressure
    },
    {
      key: 'bloodGlucose',
      title: 'Blood Glucose Monitoring',
      ...protocol.bloodGlucose
    },
    {
      key: 'weight',
      title: 'Weight Monitoring',
      ...protocol.weight
    },
    {
      key: 'sleep',
      title: 'Sleep Tracking',
      ...protocol.sleep
    }
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h3>⚙️ Monitoring Protocol</h3>
      </div>
      <div className="card-body">
        <div className="protocol-list">
          {protocols.map((p, idx) => (
            <div key={idx} className="protocol-item">
              <div style={{ 
                fontSize: '1.5rem',
                width: '48px',
                height: '48px',
                background: 'white',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}>
                {protocolIcons[p.key] || '📊'}
              </div>
              <div style={{ flex: 1 }}>
                <h4>{p.title}</h4>
                <p>
                  <strong>Frequency:</strong> {p.frequency}
                  {p.times && <> • <strong>Times:</strong> {p.times.join(', ')}</>}
                </p>
                {p.notes && <p style={{ color: '#64748b' }}>{p.notes}</p>}
                {p.device && <p><strong>Device:</strong> {p.device}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Alerts Configuration */}
        <div style={{ marginTop: '2rem' }}>
          <h4 style={{ marginBottom: '1rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🔔 Alert Thresholds
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {protocol.alerts.map((alert, idx) => (
              <div 
                key={idx} 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: alert.action.includes('Emergency') ? '#fee2e2' : '#fef3c7',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${alert.action.includes('Emergency') ? '#ef4444' : '#f59e0b'}`
                }}
              >
                <div>
                  <strong style={{ color: alert.action.includes('Emergency') ? '#991b1b' : '#92400e' }}>
                    {alert.metric}
                  </strong>
                  <p style={{ 
                    margin: 0, 
                    fontSize: '0.875rem', 
                    color: alert.action.includes('Emergency') ? '#b91c1c' : '#b45309' 
                  }}>
                    {alert.condition}
                  </p>
                </div>
                <span style={{
                  padding: '0.375rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  background: 'white',
                  color: alert.action.includes('Emergency') ? '#dc2626' : '#d97706'
                }}>
                  {alert.action}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MonitoringProtocol;
