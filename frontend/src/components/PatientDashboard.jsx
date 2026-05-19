import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import VitalsOverview from './VitalsOverview';
import ReadingsChart from './ReadingsChart';
import DevicesList from './DevicesList';
import MedicalHistory from './MedicalHistory';
import MonitoringProtocol from './MonitoringProtocol';

function PatientDashboard({ patient }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="dashboard fade-in">
      <div className="left-column">
        <ProfileCard patient={patient} />
        <DevicesList devices={patient.connectedDevices} />
      </div>
      
      <div className="right-column">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab ${activeTab === 'vitals' ? 'active' : ''}`}
            onClick={() => setActiveTab('vitals')}
          >
            💓 Vitals
          </button>
          <button 
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📋 Medical History
          </button>
          <button 
            className={`tab ${activeTab === 'protocol' ? 'active' : ''}`}
            onClick={() => setActiveTab('protocol')}
          >
            ⚙️ Protocol
          </button>
        </div>

        {activeTab === 'overview' && (
          <>
            <VitalsOverview readings={patient.readings} />
            <ReadingsChart readings={patient.readings} patientName={patient.firstName} />
          </>
        )}

        {activeTab === 'vitals' && (
          <ReadingsChart readings={patient.readings} patientName={patient.firstName} detailed />
        )}

        {activeTab === 'history' && (
          <MedicalHistory 
            history={patient.medicalHistory} 
            temperament={patient.temperament}
            emergencyContacts={patient.emergencyContacts}
          />
        )}

        {activeTab === 'protocol' && (
          <MonitoringProtocol protocol={patient.monitoringProtocol} />
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;
