import express from 'express';
import cors from 'cors';
import { getPatientById, getAllPatients, getAllPatientsInsights } from './data/patients.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/patients', (req, res) => {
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

const DEFAULT_USER_REF = process.env.DEVREV_USER_REF || 'adam@demo.com';
const DEFAULT_ACCOUNT_REF = process.env.DEVREV_ACCOUNT_REF || 'demo.com';

app.get('/api/devrev/session', async (req, res) => {
  const appId = process.env.DEVREV_APP_ID;
  const aat = process.env.DEVREV_AAT;

  if (!appId || !aat) {
    return res.status(503).json({
      success: false,
      error: 'DevRev not configured. Set DEVREV_APP_ID and DEVREV_AAT environment variables.'
    });
  }

  const userRef = req.query.user_ref || DEFAULT_USER_REF;
  const accountRef = req.query.account_ref || DEFAULT_ACCOUNT_REF;

  try {
    const response = await fetch('https://api.devrev.ai/auth-tokens.create', {
      method: 'POST',
      headers: {
        Accept: 'application/json, text/plain, */*',
        Authorization: aat,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        rev_info: {
          user_ref: userRef,
          account_ref: accountRef
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: data.message || data.error || 'Failed to create DevRev session'
      });
    }

    res.json({
      success: true,
      app_id: appId,
      access_token: data.access_token
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'DevRev session request failed'
    });
  }
});

export default app;
