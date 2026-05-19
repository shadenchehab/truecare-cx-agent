import { getPatientById, getAllPatients } from '../backend/data/patients.js';

/**
 * Vercel: GET /api/patients — list all patients
 *         GET /api/patients?id=adam@demo.com — patient details (query avoids nested-path 404s)
 */
export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const rawId = req.query.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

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
  return res.json({
    success: true,
    count: patients.length,
    data: patients
  });
}
