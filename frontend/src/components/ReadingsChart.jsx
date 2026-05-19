import React, { useState } from 'react';
import { chartTitleIcons, ClipboardList, Icon } from './icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from 'recharts';

function ReadingsChart({ readings, patientName, detailed = false }) {
  const [chartType, setChartType] = useState('bloodPressure');

  // Format BP data for chart
  const formatBPData = () => {
    const dailyData = {};
    readings.bloodPressure.forEach(reading => {
      if (!dailyData[reading.date]) {
        dailyData[reading.date] = { systolicSum: 0, diastolicSum: 0, pulseSum: 0, count: 0 };
      }
      dailyData[reading.date].systolicSum += reading.systolic;
      dailyData[reading.date].diastolicSum += reading.diastolic;
      dailyData[reading.date].pulseSum += reading.pulse;
      dailyData[reading.date].count++;
    });

    return Object.entries(dailyData).map(([date, data]) => ({
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      systolic: Math.round(data.systolicSum / data.count),
      diastolic: Math.round(data.diastolicSum / data.count),
      pulse: Math.round(data.pulseSum / data.count)
    }));
  };

  // Format Glucose data
  const formatGlucoseData = () => {
    const dailyData = {};
    readings.bloodGlucose.forEach(reading => {
      if (!dailyData[reading.date]) {
        dailyData[reading.date] = { fasting: null, postMeal: [], values: [] };
      }
      if (reading.type === 'fasting') {
        dailyData[reading.date].fasting = reading.value;
      } else {
        dailyData[reading.date].postMeal.push(reading.value);
      }
      dailyData[reading.date].values.push(reading.value);
    });

    return Object.entries(dailyData).map(([date, data]) => ({
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      fasting: data.fasting,
      average: Math.round(data.values.reduce((a, b) => a + b, 0) / data.values.length),
      max: Math.max(...data.values)
    }));
  };

  // Format Sleep data
  const formatSleepData = () => {
    return readings.sleep.map(s => ({
      date: new Date(s.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      duration: parseFloat(s.duration.toFixed(1)),
      deepSleep: s.deepSleep / 60,
      remSleep: s.remSleep / 60,
      quality: s.quality
    }));
  };

  // Format Heart Rate data
  const formatHRData = () => {
    return readings.heartRate.map(hr => ({
      date: new Date(hr.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      resting: hr.resting,
      average: hr.average,
      max: hr.max
    }));
  };

  const chartConfigs = {
    bloodPressure: {
      title: 'Blood Pressure Trends',
      data: formatBPData(),
      lines: [
        { dataKey: 'systolic', stroke: '#e11d48', name: 'Systolic' },
        { dataKey: 'diastolic', stroke: '#3b82f6', name: 'Diastolic' }
      ],
      yDomain: [50, 180]
    },
    bloodGlucose: {
      title: 'Blood Glucose Levels',
      data: formatGlucoseData(),
      lines: [
        { dataKey: 'fasting', stroke: '#7c3aed', name: 'Fasting' },
        { dataKey: 'average', stroke: '#0d9488', name: 'Daily Avg' }
      ],
      yDomain: [60, 220]
    },
    sleep: {
      title: 'Sleep Analysis',
      data: formatSleepData(),
      lines: [
        { dataKey: 'duration', stroke: '#8b5cf6', name: 'Hours' }
      ],
      yDomain: [0, 10]
    },
    heartRate: {
      title: 'Heart Rate',
      data: formatHRData(),
      lines: [
        { dataKey: 'resting', stroke: '#ef4444', name: 'Resting' },
        { dataKey: 'average', stroke: '#f97316', name: 'Average' }
      ],
      yDomain: [40, 160]
    }
  };

  const currentChart = chartConfigs[chartType];

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <div className="card-header">
        <h3 className="with-icon">
          <Icon icon={chartTitleIcons[chartType]} size={20} className="heading-icon" />
          {currentChart.title}
        </h3>
        <div className="tabs" style={{ margin: 0, padding: '0.25rem', background: 'var(--gray-100)' }}>
          <button 
            className={`tab ${chartType === 'bloodPressure' ? 'active' : ''}`}
            onClick={() => setChartType('bloodPressure')}
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            BP
          </button>
          <button 
            className={`tab ${chartType === 'bloodGlucose' ? 'active' : ''}`}
            onClick={() => setChartType('bloodGlucose')}
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            Glucose
          </button>
          <button 
            className={`tab ${chartType === 'sleep' ? 'active' : ''}`}
            onClick={() => setChartType('sleep')}
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            Sleep
          </button>
          <button 
            className={`tab ${chartType === 'heartRate' ? 'active' : ''}`}
            onClick={() => setChartType('heartRate')}
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            Heart Rate
          </button>
        </div>
      </div>
      <div className="card-body">
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentChart.data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                {currentChart.lines.map((line, idx) => (
                  <linearGradient key={idx} id={`color-${line.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={line.stroke} stopOpacity={0.15}/>
                    <stop offset="95%" stopColor={line.stroke} stopOpacity={0}/>
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis 
                domain={currentChart.yDomain}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <Tooltip 
                contentStyle={{ 
                  background: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
                }}
              />
              <Legend />
              {currentChart.lines.map((line, idx) => (
                <Area
                  key={idx}
                  type="monotone"
                  dataKey={line.dataKey}
                  stroke={line.stroke}
                  strokeWidth={2}
                  fill={`url(#color-${line.dataKey})`}
                  name={line.name}
                  dot={{ fill: line.stroke, strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, stroke: 'white', strokeWidth: 2 }}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {detailed && (
          <div style={{ marginTop: '2rem', overflowX: 'auto' }}>
            <h4 className="with-icon" style={{ marginBottom: '1rem', color: '#475569' }}>
              <Icon icon={ClipboardList} size={18} className="heading-icon" />
              Recent Readings
            </h4>
            <table className="readings-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  {chartType === 'bloodPressure' && (
                    <>
                      <th>Systolic</th>
                      <th>Diastolic</th>
                      <th>Pulse</th>
                    </>
                  )}
                  {chartType === 'bloodGlucose' && (
                    <>
                      <th>Value (mg/dL)</th>
                      <th>Type</th>
                    </>
                  )}
                  {chartType === 'sleep' && (
                    <>
                      <th>Duration</th>
                      <th>Quality</th>
                      <th>Deep Sleep</th>
                    </>
                  )}
                  {chartType === 'heartRate' && (
                    <>
                      <th>Resting</th>
                      <th>Average</th>
                      <th>Max</th>
                    </>
                  )}
                  <th>Device</th>
                </tr>
              </thead>
              <tbody>
                {chartType === 'bloodPressure' && readings.bloodPressure.slice(-10).reverse().map((r, idx) => (
                  <tr key={idx}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>{r.time}</td>
                    <td>{r.systolic}</td>
                    <td>{r.diastolic}</td>
                    <td>{r.pulse}</td>
                    <td>{r.device}</td>
                  </tr>
                ))}
                {chartType === 'bloodGlucose' && readings.bloodGlucose.slice(-10).reverse().map((r, idx) => (
                  <tr key={idx}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>{r.time}</td>
                    <td>{r.value}</td>
                    <td style={{ textTransform: 'capitalize' }}>{r.type.replace('-', ' ')}</td>
                    <td>{r.device}</td>
                  </tr>
                ))}
                {chartType === 'sleep' && readings.sleep.slice(-7).reverse().map((r, idx) => (
                  <tr key={idx}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>-</td>
                    <td>{r.duration.toFixed(1)} hrs</td>
                    <td style={{ textTransform: 'capitalize' }}>{r.quality}</td>
                    <td>{r.deepSleep} min</td>
                    <td>{r.device}</td>
                  </tr>
                ))}
                {chartType === 'heartRate' && readings.heartRate.slice(-7).reverse().map((r, idx) => (
                  <tr key={idx}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>-</td>
                    <td>{r.resting} BPM</td>
                    <td>{r.average} BPM</td>
                    <td>{r.max} BPM</td>
                    <td>{r.device}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReadingsChart;
