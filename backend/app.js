import express from 'express';
import cors from 'cors';
import { createDevRevSession } from './devrev.js';
import { getPatientById, getAllPatients, getAllPatientsInsights } from './data/patients.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/patients', (req, res) => {
  const { id } = req.query;

  if (id) {
    const patient = getPatientById(id);
    if (!patient) {
      return res.status(404).json({
        success: false,
        error: 'Patient not found',
        message: `No patient found with ID: ${id}`
      });
    }
    return res.json({ success: true, data: patient });
  }

  const patients = getAllPatients();
  res.json({
    success: true,
    count: patients.length,
    data: patients
  });
});

app.get('/api/insights', (req, res) => {
  const insights = getAllPatientsInsights();
  insights.sort((a, b) => b.riskScore - a.riskScore);
  res.json({
    success: true,
    count: insights.length,
    data: insights
  });
});

app.get('/api/patients/:id', (req, res) => {
  const { id } = req.params;
  const patient = getPatientById(id);

  if (!patient) {
    return res.status(404).json({
      success: false,
      error: 'Patient not found',
      message: `No patient found with ID: ${id}`
    });
  }

  res.json({
    success: true,
    data: patient
  });
});

app.get('/api/patients/:id/readings/:type', (req, res) => {
  const { id, type } = req.params;
  const patient = getPatientById(id);

  if (!patient) {
    return res.status(404).json({
      success: false,
      error: 'Patient not found'
    });
  }

  const validTypes = ['bloodPressure', 'bloodGlucose', 'sleep', 'heartRate', 'oxygenSaturation', 'weight', 'temperature'];

  if (!validTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid reading type',
      validTypes
    });
  }

  res.json({
    success: true,
    patientId: id,
    patientName: patient.fullName,
    readingType: type,
    data: patient.readings[type]
  });
});

app.get('/api/patients/:id/devices', (req, res) => {
  const { id } = req.params;
  const patient = getPatientById(id);

  if (!patient) {
    return res.status(404).json({
      success: false,
      error: 'Patient not found'
    });
  }

  res.json({
    success: true,
    patientId: id,
    patientName: patient.fullName,
    data: patient.connectedDevices
  });
});

app.get('/api/patients/:id/permissions', (req, res) => {
  const { id } = req.params;
  const patient = getPatientById(id);

  if (!patient) {
    return res.status(404).json(false);
  }

  const permissions = patient.appPermissions;
  const hasRequiredPermissions = permissions.bluetooth && permissions.location;

  res.json(hasRequiredPermissions);
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Healthcare Monitoring API'
  });
});

app.get('/api/devrev/session', async (req, res) => {
  try {
    const result = await createDevRevSession({
      user_ref: req.query.user_ref,
      account_ref: req.query.account_ref
    });
    res.status(result.status).json(result.body);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'DevRev session request failed'
    });
  }
});

export default app;
