import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flame,
  Icon,
  Lightbulb,
  Pill,
  RiskLevelIcon,
  SeverityIcon,
  Siren,
  XCircle,
  Zap
} from './icons';


function PatientInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('risk');

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const response = await fetch('/api/insights');
      const data = await response.json();
      if (data.success) {
        setInsights(data.data);
      }
    } catch (error) {
      console.error('Error fetching insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadgeClass = (level) => {
    switch (level.toLowerCase()) {
      case 'high': return 'risk-badge high';
      case 'moderate': return 'risk-badge moderate';
      case 'medium': return 'risk-badge moderate';
      case 'low': return 'risk-badge low';
      default: return 'risk-badge';
    }
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: { bg: '#fee2e2', color: '#b91c1c', icon: Flame, label: 'High Priority' },
      medium: { bg: '#fef3c7', color: '#92400e', icon: Zap, label: 'Medium' },
      routine: { bg: '#d1fae5', color: '#059669', icon: Check, label: 'Routine' }
    };
    const style = styles[priority] || styles.routine;
    return (
      <span style={{
        background: style.bg,
        color: style.color,
        padding: '0.25rem 0.75rem',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem'
      }}>
        <Icon icon={style.icon} size={14} />
        {style.label}
      </span>
    );
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysSince = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const diffTime = today - date;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDaysUntil = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="insights-dashboard fade-in">
      {/* Section Tabs */}
      <div className="insights-tabs">
        <button 
          className={`insights-tab ${activeSection === 'risk' ? 'active' : ''}`}
          onClick={() => setActiveSection('risk')}
        >
          <Icon icon={AlertTriangle} size={16} className="tab-icon" />
          Risk Overview
        </button>
        <button 
          className={`insights-tab ${activeSection === 'medication' ? 'active' : ''}`}
          onClick={() => setActiveSection('medication')}
        >
          <Icon icon={Pill} size={16} className="tab-icon" />
          Medication Adherence
        </button>
        <button 
          className={`insights-tab ${activeSection === 'visits' ? 'active' : ''}`}
          onClick={() => setActiveSection('visits')}
        >
          <Icon icon={Calendar} size={16} className="tab-icon" />
          Visit Planning
        </button>
      </div>

      {/* Risk Overview Section */}
      {activeSection === 'risk' && (
        <div className="insights-section">
          <div className="section-header">
            <h2 className="with-icon"><Icon icon={AlertTriangle} size={22} className="heading-icon" />Patient Risk Overview</h2>
            <p className="section-subtitle">Patients ranked by risk score • Real-time monitoring alerts</p>
          </div>

          <div className="risk-table-container">
            <table className="risk-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Risk Score</th>
                  <th>Risk Level</th>
                  <th>Primary Concern</th>
                  <th>Recent Signals</th>
                </tr>
              </thead>
              <tbody>
                {insights.map((patient) => (
                  <tr key={patient.id} className={`risk-row ${patient.riskLevel.toLowerCase()}`}>
                    <td>
                      <div className="patient-cell">
                        <img src={patient.photo} alt={patient.fullName} className="patient-mini-avatar" />
                        <div>
                          <strong>{patient.fullName}</strong>
                          <span className="patient-age">{patient.age} yrs</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="risk-score-bar">
                        <div 
                          className="risk-score-fill"
                          style={{ 
                            width: `${patient.riskScore}%`,
                            background: patient.riskScore > 60 ? '#ef4444' : patient.riskScore > 30 ? '#f59e0b' : '#22c55e'
                          }}
                        ></div>
                        <span className="risk-score-value">{patient.riskScore}</span>
                      </div>
                    </td>
                    <td>
                      <span className={getRiskBadgeClass(patient.riskLevel)}>
                        <RiskLevelIcon level={patient.riskLevel} /> {patient.riskLevel}
                      </span>
                    </td>
                    <td>
                      {patient.riskSignals[0]?.signal || 'No concerns'}
                    </td>
                    <td>
                      <div className="signal-tags">
                        {patient.riskSignals.slice(0, 2).map((signal, idx) => (
                          <span 
                            key={idx} 
                            className={`signal-tag ${signal.severity}`}
                            title={signal.detail}
                          >
                            {signal.signal}
                          </span>
                        ))}
                        {patient.riskSignals.length === 0 && (
                          <span className="signal-tag stable">All stable</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Risk Cards */}
          <div className="risk-cards-grid">
            {insights.map((patient) => (
              <div key={patient.id} className={`risk-detail-card ${patient.riskLevel.toLowerCase()}`}>
                <div className="risk-card-header">
                  <img src={patient.photo} alt={patient.fullName} className="risk-card-avatar" />
                  <div>
                    <h4>{patient.firstName}</h4>
                    <span className={getRiskBadgeClass(patient.riskLevel)}>
                      <RiskLevelIcon level={patient.riskLevel} /> {patient.riskLevel} Risk
                    </span>
                  </div>
                  <div className="risk-score-circle">
                    <span>{patient.riskScore}</span>
                  </div>
                </div>
                <div className="risk-signals-list">
                  {patient.riskSignals.length > 0 ? (
                    patient.riskSignals.map((signal, idx) => (
                      <div key={idx} className={`signal-item ${signal.severity}`}>
                        <span className="signal-severity">
                          <SeverityIcon severity={signal.severity} size={14} />
                        </span>
                        <div className="signal-content">
                          <strong>{signal.signal}</strong>
                          <p>{signal.detail}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="signal-item stable">
                      <span className="signal-severity"><Icon icon={CheckCircle2} size={16} className="severity-icon low" /></span>
                      <div className="signal-content">
                        <strong>All vitals stable</strong>
                        <p>No risk signals detected this week</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Medication Adherence Section */}
      {activeSection === 'medication' && (
        <div className="insights-section">
          <div className="section-header">
            <h2 className="with-icon"><Icon icon={Pill} size={22} className="heading-icon" />Medication Adherence</h2>
            <p className="section-subtitle">Weekly adherence tracking • Missed and late doses</p>
          </div>

          <div className="adherence-grid">
            {insights.map((patient) => (
              <div key={patient.id} className="adherence-card">
                <div className="adherence-header">
                  <div className="patient-cell">
                    <img src={patient.photo} alt={patient.fullName} className="patient-mini-avatar" />
                    <div>
                      <strong>{patient.fullName}</strong>
                      <span className="patient-age">{patient.diagnosedConditions[0]?.condition}</span>
                    </div>
                  </div>
                  <div className="adherence-score-ring" style={{
                    '--score': patient.medicationAdherence.overallScore,
                    '--color': patient.medicationAdherence.overallScore >= 90 ? '#22c55e' : 
                               patient.medicationAdherence.overallScore >= 70 ? '#f59e0b' : '#ef4444'
                  }}>
                    <span>{patient.medicationAdherence.overallScore}%</span>
                  </div>
                </div>

                {/* Weekly Bar Chart */}
                <div className="adherence-chart">
                  <h5>Weekly Adherence</h5>
                  <div className="adherence-bars">
                    {patient.medicationAdherence.weeklyData.map((day, idx) => {
                      const adherenceRate = (day.taken / day.scheduled) * 100;
                      return (
                        <div key={idx} className="bar-container">
                          <div 
                            className="adherence-bar"
                            style={{ 
                              height: `${adherenceRate}%`,
                              background: adherenceRate === 100 ? '#22c55e' : 
                                         adherenceRate >= 75 ? '#f59e0b' : '#ef4444'
                            }}
                          ></div>
                          <span className="bar-label">
                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }).charAt(0)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Events */}
                {patient.medicationAdherence.recentEvents.length > 0 && (
                  <div className="adherence-events">
                    <h5>Recent Events</h5>
                    {patient.medicationAdherence.recentEvents.slice(0, 3).map((event, idx) => (
                      <div key={idx} className={`event-item ${event.event}`}>
                        <span className="event-icon">
                          {event.event === 'missed' ? <Icon icon={XCircle} size={16} /> : <Icon icon={Clock} size={16} />}
                        </span>
                        <div className="event-content">
                          <strong>{event.medication}</strong>
                          <span className="event-type">{event.event}</span>
                          <p>{event.reason || `Scheduled: ${event.scheduledTime}`}</p>
                        </div>
                        <span className="event-date">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Insights */}
                <div className="adherence-insights">
                  {patient.medicationAdherence.insights.map((insight, idx) => (
                    <div key={idx} className="insight-item">
                      <span className="insight-icon"><Icon icon={Lightbulb} size={16} /></span>
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visit Planning Section */}
      {activeSection === 'visits' && (
        <div className="insights-section">
          <div className="section-header">
            <h2 className="with-icon"><Icon icon={Calendar} size={22} className="heading-icon" />Visit Planning Assistant</h2>
            <p className="section-subtitle">Schedule optimization • Priority recommendations</p>
          </div>

          <div className="visit-planning-grid">
            {/* Priority Queue */}
            <div className="visit-queue-card">
              <h3 className="with-icon"><Icon icon={Flame} size={20} className="heading-icon" />Priority Queue</h3>
              <div className="visit-queue">
                {[...insights]
                  .sort((a, b) => {
                    const priority = { high: 3, medium: 2, routine: 1 };
                    return priority[b.visitPriority] - priority[a.visitPriority];
                  })
                  .map((patient, idx) => (
                    <div key={patient.id} className={`queue-item ${patient.visitPriority}`}>
                      <span className="queue-rank">#{idx + 1}</span>
                      <img src={patient.photo} alt={patient.fullName} className="patient-mini-avatar" />
                      <div className="queue-info">
                        <strong>{patient.fullName}</strong>
                        <p>{patient.visitReason}</p>
                      </div>
                      {getPriorityBadge(patient.visitPriority)}
                    </div>
                  ))}
              </div>
            </div>

            {/* Visit Schedule Table */}
            <div className="visit-schedule-card">
              <h3 className="with-icon"><Icon icon={ClipboardList} size={20} className="heading-icon" />Visit Schedule</h3>
              <table className="visit-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Last Visit</th>
                    <th>Days Since</th>
                    <th>Next Scheduled</th>
                    <th>Days Until</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {insights.map((patient) => {
                    const daysSince = getDaysSince(patient.lastVisit);
                    const daysUntil = getDaysUntil(patient.nextAppointment);
                    return (
                      <tr key={patient.id}>
                        <td>
                          <div className="patient-cell">
                            <img src={patient.photo} alt={patient.fullName} className="patient-mini-avatar" />
                            <strong>{patient.firstName}</strong>
                          </div>
                        </td>
                        <td>{formatDate(patient.lastVisit)}</td>
                        <td>
                          <span className={`days-badge ${daysSince > 30 ? 'warning' : ''}`}>
                            {daysSince} days
                          </span>
                        </td>
                        <td>{formatDate(patient.nextAppointment)}</td>
                        <td>
                          <span className={`days-badge ${daysUntil < 7 ? 'soon' : ''}`}>
                            {daysUntil} days
                          </span>
                        </td>
                        <td>{getPriorityBadge(patient.visitPriority)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recommendations */}
          <div className="visit-recommendations">
            <h3 className="with-icon"><Icon icon={Lightbulb} size={20} className="heading-icon" />Recommendations</h3>
            <div className="recommendation-cards">
              {insights.filter(p => p.visitPriority === 'high').map((patient) => (
                <div key={patient.id} className="recommendation-card urgent">
                  <div className="rec-icon"><Icon icon={Siren} size={22} /></div>
                  <div className="rec-content">
                    <h4>Urgent: Schedule {patient.firstName}'s visit sooner</h4>
                    <p>
                      {patient.visitReason}. Current appointment is on {formatDate(patient.nextAppointment)}.
                      Consider moving up based on recent {patient.riskSignals[0]?.signal.toLowerCase() || 'health signals'}.
                    </p>
                  </div>
                </div>
              ))}
              {insights.filter(p => p.medicationAdherence.overallScore < 90).map((patient) => (
                <div key={`med-${patient.id}`} className="recommendation-card info">
                  <div className="rec-icon"><Icon icon={Pill} size={22} /></div>
                  <div className="rec-content">
                    <h4>Medication Review: {patient.firstName}</h4>
                    <p>
                      Adherence at {patient.medicationAdherence.overallScore}%. 
                      Discuss {patient.medicationAdherence.recentEvents[0]?.medication || 'medication schedule'} during next visit.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientInsights;
