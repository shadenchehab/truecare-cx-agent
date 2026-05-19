// Generate dates for the past week
const generateWeekDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
};

const weekDates = generateWeekDates();

// Adam's readings - 65 years old, diabetic
// Blood pressure tends to be slightly elevated (stage 1 hypertension common in diabetics)
// Blood glucose varies as diabetic, sometimes spikes after meals
// Sleep quality varies, typical for elderly
const adamReadings = {
  bloodPressure: [
    // 3x daily readings for a week (morning, afternoon, evening)
    ...weekDates.flatMap((date, dayIndex) => [
      { date, time: "07:30", systolic: 138 + Math.floor(Math.random() * 8), diastolic: 85 + Math.floor(Math.random() * 5), pulse: 72 + Math.floor(Math.random() * 6), device: "Omron BP7000" },
      { date, time: "14:00", systolic: 142 + Math.floor(Math.random() * 10), diastolic: 88 + Math.floor(Math.random() * 6), pulse: 76 + Math.floor(Math.random() * 8), device: "Omron BP7000" },
      { date, time: "20:30", systolic: 135 + Math.floor(Math.random() * 6), diastolic: 82 + Math.floor(Math.random() * 5), pulse: 70 + Math.floor(Math.random() * 5), device: "Omron BP7000" },
    ])
  ],
  bloodGlucose: [
    // Diabetic readings - fasting and post-meal, typical for Type 2 diabetes
    ...weekDates.flatMap((date, dayIndex) => [
      { date, time: "06:45", value: 125 + Math.floor(Math.random() * 25), unit: "mg/dL", type: "fasting", device: "WowGo Health Glucose Monitor" },
      { date, time: "09:00", value: 165 + Math.floor(Math.random() * 35), unit: "mg/dL", type: "post-breakfast", device: "WowGo Health Glucose Monitor" },
      { date, time: "14:30", value: 155 + Math.floor(Math.random() * 30), unit: "mg/dL", type: "post-lunch", device: "WowGo Health Glucose Monitor" },
      { date, time: "21:00", value: 140 + Math.floor(Math.random() * 20), unit: "mg/dL", type: "post-dinner", device: "WowGo Health Glucose Monitor" },
    ])
  ],
  sleep: weekDates.map((date, i) => ({
    date,
    duration: 5.5 + Math.random() * 1.5, // 5.5-7 hours (elderly often sleep less)
    quality: ["fair", "good", "fair", "poor", "good", "fair", "good"][i],
    deepSleep: 45 + Math.floor(Math.random() * 25), // minutes
    remSleep: 55 + Math.floor(Math.random() * 30), // minutes
    awakenings: 2 + Math.floor(Math.random() * 3),
    device: "Oura Ring Gen 3"
  })),
  heartRate: weekDates.map(date => ({
    date,
    resting: 68 + Math.floor(Math.random() * 8),
    average: 74 + Math.floor(Math.random() * 10),
    max: 105 + Math.floor(Math.random() * 15),
    device: "Oura Ring Gen 3"
  })),
  oxygenSaturation: weekDates.map(date => ({
    date,
    average: 95 + Math.floor(Math.random() * 2),
    min: 92 + Math.floor(Math.random() * 3),
    device: "Oura Ring Gen 3"
  })),
  weight: weekDates.map((date, i) => ({
    date,
    value: 198 + Math.random() * 2, // lbs, slightly overweight for his condition
    bmi: 29.2 + Math.random() * 0.3,
    bodyFat: 28 + Math.random() * 1,
    device: "Withings Body+ Scale"
  })),
  temperature: weekDates.map(date => ({
    date,
    time: "07:00",
    value: 97.8 + Math.random() * 0.6,
    unit: "°F",
    device: "Withings Thermo"
  }))
};

// Sara's readings - 44 years old, low blood pressure (hypotension)
// BP typically runs low, may experience dizziness
// Otherwise healthy, good sleep, normal glucose
const saraReadings = {
  bloodPressure: [
    ...weekDates.flatMap((date, dayIndex) => [
      { date, time: "07:00", systolic: 95 + Math.floor(Math.random() * 8), diastolic: 58 + Math.floor(Math.random() * 5), pulse: 65 + Math.floor(Math.random() * 6), device: "Omron Evolv" },
      { date, time: "13:00", systolic: 100 + Math.floor(Math.random() * 10), diastolic: 62 + Math.floor(Math.random() * 6), pulse: 70 + Math.floor(Math.random() * 8), device: "Omron Evolv" },
      { date, time: "19:30", systolic: 98 + Math.floor(Math.random() * 7), diastolic: 60 + Math.floor(Math.random() * 5), pulse: 68 + Math.floor(Math.random() * 5), device: "Omron Evolv" },
    ])
  ],
  bloodGlucose: [
    // Normal non-diabetic readings
    ...weekDates.flatMap((date, dayIndex) => [
      { date, time: "07:00", value: 82 + Math.floor(Math.random() * 12), unit: "mg/dL", type: "fasting", device: "WowGo Health Glucose Monitor" },
      { date, time: "10:00", value: 115 + Math.floor(Math.random() * 20), unit: "mg/dL", type: "post-breakfast", device: "WowGo Health Glucose Monitor" },
    ])
  ],
  sleep: weekDates.map((date, i) => ({
    date,
    duration: 7 + Math.random() * 1.5, // 7-8.5 hours (healthy adult sleep)
    quality: ["good", "excellent", "good", "good", "excellent", "good", "excellent"][i],
    deepSleep: 70 + Math.floor(Math.random() * 30),
    remSleep: 85 + Math.floor(Math.random() * 25),
    awakenings: Math.floor(Math.random() * 2),
    device: "Fitbit Sense 2"
  })),
  heartRate: weekDates.map(date => ({
    date,
    resting: 58 + Math.floor(Math.random() * 6), // Lower resting HR (athletic)
    average: 68 + Math.floor(Math.random() * 8),
    max: 145 + Math.floor(Math.random() * 20), // Higher max (active lifestyle)
    device: "Fitbit Sense 2"
  })),
  oxygenSaturation: weekDates.map(date => ({
    date,
    average: 97 + Math.floor(Math.random() * 2),
    min: 95 + Math.floor(Math.random() * 2),
    device: "Fitbit Sense 2"
  })),
  weight: weekDates.map((date, i) => ({
    date,
    value: 138 + Math.random() * 1.5,
    bmi: 22.5 + Math.random() * 0.3,
    bodyFat: 24 + Math.random() * 1,
    device: "Withings Body+ Scale"
  })),
  temperature: weekDates.map(date => ({
    date,
    time: "07:15",
    value: 98.2 + Math.random() * 0.5,
    unit: "°F",
    device: "Withings Thermo"
  }))
};

export const patients = {
  "adam@demo.com": {
    // Identity & Demographics
    id: "adam@demo.com",
    mrn: "MRN-2024-78542",
    fullName: "Adam Richardson",
    firstName: "Adam",
    lastName: "Richardson",
    dateOfBirth: "1961-03-15",
    age: 65,
    gender: "Male",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    address: {
      street: "742 Maple Grove Lane",
      city: "Austin",
      state: "TX",
      zipCode: "78745",
      country: "USA"
    },
    contact: {
      phone: "(512) 555-0147",
      email: "adam.richardson@email.com",
      preferredMethod: "phone"
    },
    emergencyContacts: [
      {
        name: "Martha Richardson",
        relationship: "Spouse",
        phone: "(512) 555-0148"
      },
      {
        name: "David Richardson",
        relationship: "Son",
        phone: "(512) 555-0289"
      }
    ],
    insurance: {
      provider: "Blue Cross Blue Shield",
      policyNumber: "BCB-TX-889542",
      groupNumber: "GRP-4521",
      expirationDate: "2026-12-31"
    },
    preferredLanguage: "English",
    primaryCarePhysician: {
      name: "Dr. Emily Chen",
      specialty: "Internal Medicine",
      phone: "(512) 555-3200",
      clinic: "Austin Medical Associates"
    },

    // Medical History
    medicalHistory: {
      diagnosedConditions: [
        { condition: "Type 2 Diabetes Mellitus", diagnosedDate: "2015-08-20", status: "active", severity: "moderate" },
        { condition: "Stage 1 Hypertension", diagnosedDate: "2018-03-10", status: "active", severity: "mild" },
        { condition: "Hyperlipidemia", diagnosedDate: "2016-01-15", status: "controlled", severity: "mild" }
      ],
      pastMedicalHistory: [
        "Appendectomy (1985)",
        "Mild heart murmur (benign)",
        "Seasonal allergies"
      ],
      surgicalHistory: [
        { procedure: "Appendectomy", date: "1985-06-12", hospital: "St. David's Medical Center" },
        { procedure: "Cataract surgery (left eye)", date: "2022-09-15", hospital: "Austin Eye Center" }
      ],
      allergies: [
        { allergen: "Penicillin", reaction: "Hives", severity: "moderate" },
        { allergen: "Shellfish", reaction: "Throat swelling", severity: "severe" }
      ],
      medications: [
        { name: "Metformin", dosage: "1000mg", frequency: "twice daily", purpose: "Diabetes" },
        { name: "Lisinopril", dosage: "10mg", frequency: "once daily", purpose: "Blood pressure" },
        { name: "Atorvastatin", dosage: "20mg", frequency: "once daily at bedtime", purpose: "Cholesterol" }
      ]
    },

    // Patient Temperament
    temperament: {
      mood: "Generally calm and cooperative",
      demeanor: "Patient, understanding",
      stressResponse: "Handles stress well, prefers clear explanations",
      notes: "Adam is a retired engineer who appreciates detailed information about his conditions. He's very compliant with medication and monitoring schedules."
    },

    // Monitoring Protocol
    monitoringProtocol: {
      bloodPressure: { frequency: "3x daily", times: ["07:30", "14:00", "20:30"], notes: "Before meals" },
      bloodGlucose: { frequency: "4x daily", times: ["06:45", "09:00", "14:30", "21:00"], notes: "Fasting and post-meal" },
      weight: { frequency: "daily", times: ["07:00"], notes: "Before breakfast" },
      sleep: { frequency: "continuous", device: "Oura Ring Gen 3" },
      alerts: [
        { metric: "Blood Glucose", condition: "Above 200 mg/dL", action: "Notify care team" },
        { metric: "Blood Glucose", condition: "Below 70 mg/dL", action: "Emergency alert" },
        { metric: "Blood Pressure", condition: "Above 160/100", action: "Notify care team" }
      ]
    },

    // Connected Devices
    connectedDevices: [
      { name: "Omron BP7000", type: "Blood Pressure Monitor", status: "connected", lastSync: "2026-03-06T07:35:00Z" },
      { name: "WowGo Health Glucose Monitor", type: "Glucose Monitor", status: "connected", lastSync: "2026-03-06T06:50:00Z" },
      { name: "Oura Ring Gen 3", type: "Sleep & Activity Tracker", status: "connected", lastSync: "2026-03-06T08:00:00Z" },
      { name: "Withings Body+ Scale", type: "Smart Scale", status: "connected", lastSync: "2026-03-06T07:05:00Z" },
      { name: "Withings Thermo", type: "Smart Thermometer", status: "connected", lastSync: "2026-03-06T07:02:00Z" }
    ],

    // Vital Signs (IoT Monitored)
    readings: adamReadings,

    // Medication Adherence
    medicationAdherence: {
      overallScore: 85,
      weeklyData: weekDates.map((date, i) => ({
        date,
        scheduled: 4, // Metformin 2x, Lisinopril 1x, Atorvastatin 1x
        taken: [4, 3, 4, 4, 3, 4, 4][i],
        missed: [0, 1, 0, 0, 1, 0, 0][i],
        late: [0, 0, 1, 0, 0, 0, 1][i]
      })),
      recentEvents: [
        { date: weekDates[1], medication: "Lisinopril", event: "missed", time: "08:00", reason: "Forgot - was traveling" },
        { date: weekDates[2], medication: "Atorvastatin", event: "late", time: "23:45", scheduledTime: "21:00" },
        { date: weekDates[4], medication: "Metformin (evening)", event: "missed", time: "20:00", reason: "Ran out of medication" },
        { date: weekDates[6], medication: "Atorvastatin", event: "late", time: "22:30", scheduledTime: "21:00" }
      ],
      insights: [
        "Missed 2 blood pressure medications this week",
        "Evening doses occasionally taken late",
        "Consider setting reminder for Atorvastatin"
      ]
    },

    // Risk Signals
    riskSignals: [
      { signal: "Elevated BP readings", severity: "medium", date: weekDates[5], detail: "3 readings above 150 systolic" },
      { signal: "Glucose spike detected", severity: "high", date: weekDates[3], detail: "Post-meal reading of 198 mg/dL" },
      { signal: "Missed medication", severity: "medium", date: weekDates[4], detail: "Evening Metformin missed" }
    ],

    // App Permissions
    appPermissions: {
      bluetooth: true,
      location: true,
      notifications: true,
      healthKit: true
    },

    // Status
    status: "Active",
    riskLevel: "Moderate",
    riskScore: 68,
    lastVisit: "2026-02-15",
    nextAppointment: "2026-03-20",
    visitPriority: "high",
    visitReason: "Glucose management review needed"
  },

  "sara@demo.com": {
    // Identity & Demographics
    id: "sara@demo.com",
    mrn: "MRN-2024-91234",
    fullName: "Sara Mitchell",
    firstName: "Sara",
    lastName: "Mitchell",
    dateOfBirth: "1982-07-22",
    age: 44,
    gender: "Female",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    address: {
      street: "1825 Riverside Drive, Apt 4B",
      city: "Austin",
      state: "TX",
      zipCode: "78704",
      country: "USA"
    },
    contact: {
      phone: "(512) 555-0293",
      email: "sara.mitchell@email.com",
      preferredMethod: "email"
    },
    emergencyContacts: [
      {
        name: "James Mitchell",
        relationship: "Husband",
        phone: "(512) 555-0294"
      },
      {
        name: "Linda Brooks",
        relationship: "Sister",
        phone: "(512) 555-0411"
      }
    ],
    insurance: {
      provider: "Aetna",
      policyNumber: "AET-TX-442178",
      groupNumber: "GRP-8832",
      expirationDate: "2027-06-30"
    },
    preferredLanguage: "English",
    primaryCarePhysician: {
      name: "Dr. Robert Martinez",
      specialty: "Family Medicine",
      phone: "(512) 555-4100",
      clinic: "South Austin Family Practice"
    },

    // Medical History
    medicalHistory: {
      diagnosedConditions: [
        { condition: "Chronic Hypotension", diagnosedDate: "2019-05-10", status: "active", severity: "mild" },
        { condition: "Iron Deficiency Anemia (resolved)", diagnosedDate: "2020-02-14", status: "resolved", severity: "mild" }
      ],
      pastMedicalHistory: [
        "Occasional orthostatic hypotension",
        "Mild anxiety (managed with exercise)",
        "No major hospitalizations"
      ],
      surgicalHistory: [
        { procedure: "Cesarean section", date: "2015-04-20", hospital: "Seton Medical Center" }
      ],
      allergies: [
        { allergen: "Latex", reaction: "Skin rash", severity: "mild" }
      ],
      medications: [
        { name: "Fludrocortisone", dosage: "0.1mg", frequency: "once daily", purpose: "Blood pressure support" },
        { name: "Iron supplement", dosage: "65mg", frequency: "once daily with vitamin C", purpose: "Anemia prevention" }
      ]
    },

    // Patient Temperament
    temperament: {
      mood: "Upbeat and positive",
      demeanor: "Friendly, proactive about health",
      stressResponse: "Can become anxious during medical procedures, benefits from reassurance",
      notes: "Sara is a marketing professional who is very health-conscious. She exercises regularly (yoga, running) and tracks her health metrics diligently. May need reassurance about low BP readings."
    },

    // Monitoring Protocol
    monitoringProtocol: {
      bloodPressure: { frequency: "3x daily", times: ["07:00", "13:00", "19:30"], notes: "Standing and sitting measurements" },
      bloodGlucose: { frequency: "2x daily", times: ["07:00", "10:00"], notes: "Fasting and post-breakfast" },
      weight: { frequency: "daily", times: ["06:30"], notes: "Before exercise" },
      sleep: { frequency: "continuous", device: "Fitbit Sense 2" },
      alerts: [
        { metric: "Blood Pressure", condition: "Below 85/55", action: "Self-care protocol + notify if symptoms" },
        { metric: "Blood Pressure", condition: "Below 80/50", action: "Emergency alert" },
        { metric: "Heart Rate", condition: "Below 50 BPM at rest", action: "Notify care team" }
      ]
    },

    // Connected Devices
    connectedDevices: [
      { name: "Omron Evolv", type: "Blood Pressure Monitor", status: "disconnected", lastSync: "2026-03-04T09:15:00Z" },
      { name: "WowGo Health Glucose Monitor", type: "Glucose Monitor", status: "connected", lastSync: "2026-03-06T07:10:00Z" },
      { name: "Fitbit Sense 2", type: "Smartwatch", status: "connected", lastSync: "2026-03-06T08:00:00Z" },
      { name: "Withings Body+ Scale", type: "Smart Scale", status: "connected", lastSync: "2026-03-06T06:35:00Z" },
      { name: "WowGo Health GSH-BTS301", type: "Smart Thermometer", status: "connected", lastSync: "2026-03-06T07:20:00Z" }
    ],

    // Vital Signs (IoT Monitored)
    readings: saraReadings,

    // Medication Adherence
    medicationAdherence: {
      overallScore: 96,
      weeklyData: weekDates.map((date, i) => ({
        date,
        scheduled: 2, // Fludrocortisone 1x, Iron supplement 1x
        taken: [2, 2, 2, 2, 2, 1, 2][i],
        missed: [0, 0, 0, 0, 0, 1, 0][i],
        late: [0, 0, 0, 0, 0, 0, 0][i]
      })),
      recentEvents: [
        { date: weekDates[5], medication: "Iron supplement", event: "missed", time: "09:00", reason: "Upset stomach" }
      ],
      insights: [
        "Excellent medication adherence this week",
        "One iron supplement skipped due to stomach sensitivity",
        "Consider taking iron with food to reduce irritation"
      ]
    },

    // Risk Signals
    riskSignals: [
      { signal: "Low BP episode", severity: "low", date: weekDates[2], detail: "Morning reading 92/56, reported dizziness" }
    ],

    // App Permissions
    appPermissions: {
      bluetooth: false,
      location: false,
      notifications: true,
      healthKit: true
    },

    // Status
    status: "Active",
    riskLevel: "Low",
    riskScore: 25,
    lastVisit: "2026-02-28",
    nextAppointment: "2026-04-10",
    visitPriority: "routine",
    visitReason: "Routine follow-up"
  }
};

export const getPatientById = (id) => {
  return patients[id] || null;
};

export const getAllPatients = () => {
  return Object.values(patients).map(patient => ({
    id: patient.id,
    fullName: patient.fullName,
    age: patient.age,
    photo: patient.photo,
    status: patient.status,
    riskLevel: patient.riskLevel,
    riskScore: patient.riskScore,
    diagnosedConditions: patient.medicalHistory.diagnosedConditions.filter(c => c.status === 'active').map(c => c.condition)
  }));
};

export const getAllPatientsInsights = () => {
  return Object.values(patients).map(patient => ({
    id: patient.id,
    fullName: patient.fullName,
    firstName: patient.firstName,
    age: patient.age,
    photo: patient.photo,
    riskLevel: patient.riskLevel,
    riskScore: patient.riskScore,
    riskSignals: patient.riskSignals,
    medicationAdherence: patient.medicationAdherence,
    lastVisit: patient.lastVisit,
    nextAppointment: patient.nextAppointment,
    visitPriority: patient.visitPriority,
    visitReason: patient.visitReason,
    primaryCarePhysician: patient.primaryCarePhysician,
    diagnosedConditions: patient.medicalHistory.diagnosedConditions.filter(c => c.status === 'active')
  }));
};
