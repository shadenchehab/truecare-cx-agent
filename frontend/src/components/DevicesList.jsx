import React from 'react';
import { deviceTypeIcons, Icon, Radio, Smartphone } from './icons';

function DevicesList({ devices }) {
  const formatLastSync = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <div className="card-header">
        <h3 className="with-icon">
          <Icon icon={Smartphone} size={20} className="heading-icon" />
          Connected Devices
        </h3>
        <span style={{ 
          fontSize: '0.75rem', 
          background: '#d1fae5', 
          color: '#059669',
          padding: '0.25rem 0.75rem',
          borderRadius: '999px',
          fontWeight: '600'
        }}>
          {devices.filter(d => d.status === 'connected').length} Active
        </span>
      </div>
      <div className="card-body">
        <div className="devices-grid">
          {devices.map((device, index) => {
            const DeviceIcon = deviceTypeIcons[device.type] || Radio;
            return (
              <div key={index} className="device-item">
                <div className="device-icon">
                  <Icon icon={DeviceIcon} size={22} />
                </div>
                <div className="device-info">
                  <h4>{device.name}</h4>
                  <p>Synced {formatLastSync(device.lastSync)}</p>
                </div>
                <div className="device-status">
                  <span className={`status-dot ${device.status !== 'connected' ? 'disconnected' : ''}`}></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DevicesList;
