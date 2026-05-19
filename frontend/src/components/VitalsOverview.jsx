import React from 'react';
import { BarChart3, Icon, TrendIcon, vitalIconMap } from './icons';

function VitalsOverview({ readings }) {
  const latestBP = readings.bloodPressure[readings.bloodPressure.length - 1];
  const latestGlucose = readings.bloodGlucose[readings.bloodGlucose.length - 1];
  const latestHR = readings.heartRate[readings.heartRate.length - 1];
  const latestO2 = readings.oxygenSaturation[readings.oxygenSaturation.length - 1];
  const latestWeight = readings.weight[readings.weight.length - 1];
  const latestSleep = readings.sleep[readings.sleep.length - 1];
  const latestTemp = readings.temperature[readings.temperature.length - 1];

  const getBPTrend = () => {
    const older = readings.bloodPressure[readings.bloodPressure.length - 10];
    if (!older) return 'stable';
    const diff = latestBP.systolic - older.systolic;
    if (diff > 5) return 'up';
    if (diff < -5) return 'down';
    return 'stable';
  };

  const getGlucoseTrend = () => {
    const older = readings.bloodGlucose[readings.bloodGlucose.length - 10];
    if (!older) return 'stable';
    const diff = latestGlucose.value - older.value;
    if (diff > 10) return 'up';
    if (diff < -10) return 'down';
    return 'stable';
  };

  const vitals = [
    {
      iconKey: 'bp',
      iconClass: 'bp',
      title: 'Blood Pressure',
      value: `${latestBP.systolic}/${latestBP.diastolic}`,
      unit: 'mmHg',
      trend: getBPTrend(),
      time: latestBP.time
    },
    {
      iconKey: 'glucose',
      iconClass: 'glucose',
      title: 'Blood Glucose',
      value: latestGlucose.value,
      unit: latestGlucose.unit,
      trend: getGlucoseTrend(),
      time: latestGlucose.time
    },
    {
      iconKey: 'heart',
      iconClass: 'heart',
      title: 'Heart Rate',
      value: latestHR.resting,
      unit: 'BPM (resting)',
      trend: 'stable',
      time: 'Today'
    },
    {
      iconKey: 'oxygen',
      iconClass: 'oxygen',
      title: 'Oxygen Saturation',
      value: latestO2.average,
      unit: '% SpO₂',
      trend: 'stable',
      time: 'Today'
    },
    {
      iconKey: 'weight',
      iconClass: 'weight',
      title: 'Weight',
      value: latestWeight.value.toFixed(1),
      unit: 'lbs',
      trend: 'stable',
      time: 'Today'
    },
    {
      iconKey: 'sleep',
      iconClass: 'sleep',
      title: 'Sleep Duration',
      value: latestSleep.duration.toFixed(1),
      unit: 'hours',
      trend: 'stable',
      quality: latestSleep.quality
    },
    {
      iconKey: 'temp',
      iconClass: 'temp',
      title: 'Body Temperature',
      value: latestTemp.value.toFixed(1),
      unit: latestTemp.unit,
      trend: 'stable',
      time: latestTemp.time
    }
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="with-icon">
          <Icon icon={BarChart3} size={20} className="heading-icon" />
          Latest Vitals
        </h3>
        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
          Last updated: {new Date().toLocaleTimeString()}
        </span>
      </div>
      <div className="card-body">
        <div className="vitals-grid">
          {vitals.map((vital, index) => (
            <div key={index} className="vital-card">
              <div className="vital-header">
                <div className={`vital-icon ${vital.iconClass}`}>
                  <Icon icon={vitalIconMap[vital.iconKey]} size={20} />
                </div>
                <span className="vital-title">{vital.title}</span>
              </div>
              <div className="vital-value">
                {vital.value}
                <span className="vital-unit"> {vital.unit}</span>
              </div>
              <div className={`vital-trend ${vital.trend}`}>
                <TrendIcon trend={vital.trend} size={14} />
                <span>{vital.trend}</span>
                {vital.time && <span style={{ marginLeft: '0.5rem', color: '#94a3b8' }}>• {vital.time}</span>}
                {vital.quality && <span style={{ marginLeft: '0.5rem', color: '#94a3b8' }}>• {vital.quality}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VitalsOverview;
