import React, { useState, useEffect } from 'react';
import PatientDashboard from './components/PatientDashboard';
import PatientSelector from './components/PatientSelector';
import PatientInsights from './components/PatientInsights';
import { Activity, BarChart3, Icon, User } from './components/icons';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [listLoading, setListLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [activeView, setActiveView] = useState('patients'); // 'patients' or 'insights'

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setListLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/patients');
      const data = await response.json();
      if (data.success) {
        setPatients(data.data);
        if (data.data.length > 0) {
          fetchPatientDetails(data.data[0].id);
        }
      } else {
        setLoadError(data.error || 'Failed to load patients');
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
      setLoadError('Failed to load patients');
    } finally {
      setListLoading(false);
    }
  };

  const fetchPatientDetails = async (patientId) => {
    setDetailLoading(true);
    setLoadError(null);
    try {
      const params = new URLSearchParams({ id: patientId });
      const response = await fetch(`/api/patients?${params}`);
      const data = await response.json();
      if (data.success) {
        setSelectedPatient(data.data);
      } else {
        setSelectedPatient(null);
        setLoadError(data.error || 'Failed to load patient details');
      }
    } catch (error) {
      console.error('Error fetching patient details:', error);
      setSelectedPatient(null);
      setLoadError('Failed to load patient details');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <div className="logo-icon">
            <Icon icon={Activity} size={22} />
          </div>
          <h1>Vital<span>Link</span></h1>
        </div>
        
        {/* Main Navigation */}
        <nav className="main-nav">
          <button 
            className={`nav-btn ${activeView === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveView('patients')}
          >
            <Icon icon={User} size={16} className="nav-icon" />
            Patient Records
          </button>
          <button 
            className={`nav-btn ${activeView === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveView('insights')}
          >
            <Icon icon={BarChart3} size={16} className="nav-icon" />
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
            
            {listLoading ? (
              <div className="loading">
                <div className="loading-spinner"></div>
              </div>
            ) : detailLoading ? (
              <div className="loading">
                <div className="loading-spinner"></div>
              </div>
            ) : loadError ? (
              <div className="loading">
                <p>{loadError}</p>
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
