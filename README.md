# VitalLink - Patient Health Monitoring Dashboard

A mock healthcare application that tracks patient insights using linked health devices like blood pressure monitors, glucose monitors, sleep trackers, and more.

## Features

- **Patient Profiles** - Complete patient demographics, medical history, and emergency contacts
- **Real-time Vitals** - Blood pressure, blood glucose, heart rate, SpO₂, weight, sleep, temperature
- **Connected Devices** - Integration with Omron, WowGo Health, Oura Ring, Fitbit, and Withings devices
- **Week's Worth of Data** - Realistic readings for demo purposes
- **Beautiful Charts** - Visual trends for all vital signs
- **Monitoring Protocols** - Customized alert thresholds per patient

## Mock Patients

### Adam Richardson (PAT-001)
- **Age:** 65 years old
- **Conditions:** Type 2 Diabetes, Stage 1 Hypertension
- **Risk Level:** Moderate
- **Readings:** Slightly elevated blood pressure (typical for diabetic), variable glucose levels

### Sara Mitchell (PAT-002)
- **Age:** 44 years old
- **Conditions:** Chronic Hypotension
- **Risk Level:** Low
- **Readings:** Low blood pressure (90s/60s range), excellent sleep quality

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

### Running the App

1. **Start the Backend API** (runs on port 3001)
```bash
cd backend
npm start
```

2. **Start the Frontend** (runs on port 5173)
```bash
cd frontend
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Quick install (from repo root)

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Deploy to Vercel

This repo is configured for [Vercel](https://vercel.com) with the React frontend as static output and the Express API as a serverless function.

1. Push this repository to GitHub (see [shadenchehab/healthcare_app](https://github.com/shadenchehab/healthcare_app)).
2. In the [Vercel dashboard](https://vercel.com/new), **Import** the `healthcare_app` repository.
3. Leave the default settings — `vercel.json` sets the build command, output directory, and API rewrites.
4. Click **Deploy**. Your app will be live at `https://<project>.vercel.app` with `/api/*` routed to the backend.

No environment variables are required for the patient data API.

### DevRev Plug widget

The site includes the [DevRev Plug](https://devrev.ai) chat widget. Session tokens are created server-side via `GET /api/devrev/session` (credentials are not baked into the frontend build).

**Local:** Copy `.env.example` to `.env` at the repo root and set:

- `DEVREV_APP_ID` — your Plug app ID
- `DEVREV_AAT` — your DevRev personal access token

**Vercel:** Add the same two variables under **Project → Settings → Environment Variables** (all environments), then **Redeploy**.

The Plug signs in as **Adam Richardson** (`adam@demo.com` / `demo.com`) to match the demo patient record.

> If the Plug does not appear, open the browser console — you will see `DevRev not configured` when these env vars are missing on the server.

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/patients` | List all patients (summary) |
| `GET /api/patients?id=:id` | Get complete patient details (use email as id, e.g. `adam@demo.com`) |
| `GET /api/patients/:id` | Get patient details (local dev; nested paths may 404 on Vercel) |
| `GET /api/patients/:id/readings/:type` | Get specific readings (bloodPressure, bloodGlucose, sleep, etc.) |
| `GET /api/patients/:id/devices` | Get connected devices |
| `GET /api/insights` | Patient insights dashboard data |
| `GET /api/health` | Health check |
| `GET /api/devrev/session` | DevRev Plug session token (server-side) |

### Example API Call

```bash
# Get all patient information by ID
curl http://localhost:3001/api/patients/PAT-001
```

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** React, Vite, Recharts
- **Styling:** Custom CSS with CSS Variables

## Project Structure

```
healthcare-app/
├── api/
│   └── index.js             # Vercel serverless entry (exports Express app)
├── backend/
│   ├── app.js               # Express routes (shared by local dev + Vercel)
│   ├── server.js            # Local dev server
│   └── data/
│       └── patients.js      # Mock patient data
├── vercel.json
├── package.json
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── components/
        │   ├── DevRevPlug.jsx
        │   ├── PatientDashboard.jsx
        │   ├── PatientSelector.jsx
        │   ├── ProfileCard.jsx
        │   ├── VitalsOverview.jsx
        │   ├── ReadingsChart.jsx
        │   ├── DevicesList.jsx
        │   ├── MedicalHistory.jsx
        │   └── MonitoringProtocol.jsx
        ├── lib/
        │   └── devrevPlug.js
        └── styles/
            └── index.css
```
