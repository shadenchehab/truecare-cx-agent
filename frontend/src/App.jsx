import React, { useState, useEffect } from 'react';
import PatientDashboard from './components/PatientDashboard';
import PatientSelector from './components/PatientSelector';
import PatientInsights from './components/PatientInsights';
import DevRevPlug from './components/DevRevPlug';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('patients'); // 'patients' or 'insights'

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await fetch('/api/patients');
      const data = await response.json();
      if (data.success) {
        setPatients(data.data);
        // Auto-select first patient
        if (data.data.length > 0) {
          fetchPatientDetails(data.data[0].id);
        }
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientDetails = async (patientId) => {
    setLoading(true);
    try {
      const encodedId = encodeURIComponent(patientId);
      const response = await fetch(`/api/patients/${encodedId}`);
      const data = await response.json();
      if (data.success) {
        setSelectedPatient(data.data);
      }
    } catch (error) {
      console.error('Error fetching patient details:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <DevRevPlug />
      <header className="header">
        <div className="logo">
          <div className="logo-icon">💓</div>
          <h1>Vital<span>Link</span></h1>
        </div>
        
        {/* Main Navigation */}
        <nav className="main-nav">
          <button 
            className={`nav-btn ${activeView === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveView('patients')}
          >
            <span className="nav-icon">👤</span>
            Patient Records
          </button>
          <button 
            className={`nav-btn ${activeView === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveView('insights')}
          >
            <span className="nav-icon">📊</span>
            Patient Insights
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#64748b', fontSize: '0.875rem' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </header>

      <main className="main-content">
        {activeView === 'patients' ? (
          <>
            <PatientSelector 
              patients={patients} 
              selectedPatient={selectedPatient}
              onSelectPatient={fetchPatientDetails}
            />
            
            {loading ? (
              <div className="loading">
                <div className="loading-spinner"></div>
              </div>
            ) : selectedPatient ? (
              <PatientDashboard patient={selectedPatient} />
            ) : (
              <div className="loading">
                <p>Select a patient to view their health data</p>
              </div>
            )}
          </>
        ) : (
          <PatientInsights />
        )}
      </main>
    </div>
  );
}

export default App;
