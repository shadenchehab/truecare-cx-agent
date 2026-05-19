import app from './app.js';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🏥 Healthcare API running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET /api/patients - List all patients`);
  console.log(`   GET /api/patients/:id - Get patient details`);
  console.log(`   GET /api/patients/:id/readings/:type - Get specific readings`);
  console.log(`   GET /api/patients/:id/devices - Get connected devices`);
});
