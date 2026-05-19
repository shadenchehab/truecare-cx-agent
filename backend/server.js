import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../.env') });

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🏥 Healthcare API running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET /api/patients - List all patients`);
  console.log(`   GET /api/patients/:id - Get patient details`);
  console.log(`   GET /api/patients/:id/readings/:type - Get specific readings`);
  console.log(`   GET /api/patients/:id/devices - Get connected devices`);
});
