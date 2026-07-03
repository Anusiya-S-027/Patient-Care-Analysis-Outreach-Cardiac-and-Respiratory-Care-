export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  contact: string;
  disease: string;
  riskScore: number;
  riskLevel: RiskLevel;
  status: "Stable" | "Monitoring" | "Critical";
  heartRate: number;
  bpSystolic: number;
  bpDiastolic: number;
  spo2: number;
  respiratoryRate: number;
  medications: string[];
  history: string[];
}

const names = [
  "Rajesh Kumar","Priya Sharma","Mohammed Ali","Anita Desai","Vikram Singh",
  "Sunita Patel","Arjun Reddy","Meera Nair","Ravi Verma","Kavita Iyer",
  "Suresh Menon","Deepa Joshi","Amit Gupta","Neha Kapoor","Karthik Rao",
  "Pooja Bhatt","Sanjay Mehta","Lakshmi Pillai","Rohit Khanna","Asha Rani"
];
const diseases = ["Coronary Artery Disease","Heart Failure","COPD","Asthma","Hypertension","Arrhythmia"];
const levels: RiskLevel[] = ["Low","Medium","High","Critical"];

export const patients: Patient[] = names.map((name, i) => {
  const risk = Math.floor(20 + Math.random() * 75);
  const level: RiskLevel = risk > 80 ? "Critical" : risk > 65 ? "High" : risk > 45 ? "Medium" : "Low";
  return {
    id: `PT-${1000 + i}`,
    name,
    age: 35 + Math.floor(Math.random() * 45),
    gender: i % 2 === 0 ? "Male" : "Female",
    contact: `+91 9${Math.floor(100000000 + Math.random()*899999999)}`,
    disease: diseases[i % diseases.length],
    riskScore: risk,
    riskLevel: level,
    status: level === "Critical" ? "Critical" : level === "High" ? "Monitoring" : "Stable",
    heartRate: 60 + Math.floor(Math.random() * 50),
    bpSystolic: 110 + Math.floor(Math.random() * 50),
    bpDiastolic: 70 + Math.floor(Math.random() * 25),
    spo2: 90 + Math.floor(Math.random() * 9),
    respiratoryRate: 12 + Math.floor(Math.random() * 12),
    medications: ["Atorvastatin 20mg","Metoprolol 50mg","Aspirin 75mg"].slice(0, 1 + (i % 3)),
    history: ["Hypertension (5yr)","Type 2 Diabetes","Previous MI (2021)"].slice(0, 1 + (i % 3)),
  };
});

export const kpis = {
  totalPatients: patients.length,
  highRisk: patients.filter(p => p.riskLevel === "High" || p.riskLevel === "Critical").length,
  activeAlerts: 12,
  callsToday: 47,
};

export const heartRateTrend = Array.from({length: 12}, (_, i) => ({
  time: `${i*2}:00`, value: 65 + Math.round(Math.sin(i/2)*10 + Math.random()*8)
}));
export const bpTrend = Array.from({length: 12}, (_, i) => ({
  time: `${i*2}:00`,
  systolic: 115 + Math.round(Math.sin(i/3)*12 + Math.random()*6),
  diastolic: 75 + Math.round(Math.cos(i/3)*8 + Math.random()*4),
}));
export const spo2Trend = Array.from({length: 12}, (_, i) => ({
  time: `${i*2}:00`, value: 94 + Math.round(Math.sin(i/2)*2 + Math.random()*3)
}));

export const riskDistribution = [
  { name: "Low", value: patients.filter(p => p.riskLevel === "Low").length, color: "#22C55E" },
  { name: "Medium", value: patients.filter(p => p.riskLevel === "Medium").length, color: "#F59E0B" },
  { name: "High", value: patients.filter(p => p.riskLevel === "High").length, color: "#EF4444" },
  { name: "Critical", value: patients.filter(p => p.riskLevel === "Critical").length, color: "#991B1B" },
];

export const diseaseDistribution = diseases.map(d => ({
  name: d, value: patients.filter(p => p.disease === d).length
}));

export const ageDistribution = [
  { range: "30-40", count: patients.filter(p => p.age < 40).length },
  { range: "40-50", count: patients.filter(p => p.age >= 40 && p.age < 50).length },
  { range: "50-60", count: patients.filter(p => p.age >= 50 && p.age < 60).length },
  { range: "60-70", count: patients.filter(p => p.age >= 60 && p.age < 70).length },
  { range: "70+", count: patients.filter(p => p.age >= 70).length },
];

export const alerts = [
  { id: 1, patient: "Rajesh Kumar", type: "Critical SpO2 Drop", severity: "Critical", time: "2 min ago", action: "Immediate hospitalization" },
  { id: 2, patient: "Priya Sharma", type: "Elevated Blood Pressure", severity: "High", time: "15 min ago", action: "Review medication" },
  { id: 3, patient: "Mohammed Ali", type: "Irregular Heart Rate", severity: "High", time: "32 min ago", action: "ECG required" },
  { id: 4, patient: "Anita Desai", type: "Missed Medication", severity: "Medium", time: "1 hr ago", action: "AI outreach call" },
  { id: 5, patient: "Vikram Singh", type: "Appointment Reminder", severity: "Low", time: "2 hr ago", action: "Confirm slot" },
  { id: 6, patient: "Sunita Patel", type: "Respiratory Distress", severity: "Critical", time: "5 min ago", action: "Emergency response" },
];

export const appointments = [
  { id: 1, patient: "Arjun Reddy", time: "10:30 AM", reason: "Follow-up" },
  { id: 2, patient: "Meera Nair", time: "11:15 AM", reason: "ECG Review" },
  { id: 3, patient: "Ravi Verma", time: "01:00 PM", reason: "Consultation" },
  { id: 4, patient: "Kavita Iyer", time: "03:45 PM", reason: "Medication Review" },
];

export const outreach = [
  { id: 1, patient: "Rajesh Kumar", type: "Medication Reminder", status: "Completed", duration: "2m 14s", outcome: "Acknowledged" },
  { id: 2, patient: "Priya Sharma", type: "Symptom Collection", status: "Completed", duration: "4m 02s", outcome: "Symptoms logged" },
  { id: 3, patient: "Mohammed Ali", type: "Appointment Reminder", status: "Missed", duration: "—", outcome: "Retry scheduled" },
  { id: 4, patient: "Anita Desai", type: "Emergency Alert", status: "Completed", duration: "1m 48s", outcome: "EMS dispatched" },
  { id: 5, patient: "Vikram Singh", type: "Medication Reminder", status: "Completed", duration: "1m 30s", outcome: "Acknowledged" },
  { id: 6, patient: "Sunita Patel", type: "Symptom Collection", status: "Failed", duration: "—", outcome: "No answer" },
];

export const callStats = {
  made: 142, successful: 108, missed: 22, followUps: 34,
};

export const predictions = [
  { name: "Heart Attack", risk: 28, confidence: 92, color: "#EF4444" },
  { name: "Heart Failure", risk: 18, confidence: 88, color: "#F59E0B" },
  { name: "COPD Progression", risk: 42, confidence: 85, color: "#0EA5E9" },
  { name: "30-Day Readmission", risk: 35, confidence: 90, color: "#2563EB" },
  { name: "Respiratory Failure", risk: 12, confidence: 94, color: "#22C55E" },
];

export const weeklyTrend = Array.from({length: 7}, (_, i) => ({
  day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],
  hr: 70 + Math.round(Math.random()*15),
  spo2: 94 + Math.round(Math.random()*4),
  bp: 120 + Math.round(Math.random()*15),
}));

export const adherenceData = Array.from({length: 6}, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun"][i],
  adherence: 70 + Math.round(Math.random()*25),
  outreach: 60 + Math.round(Math.random()*30),
}));

export const readmissionTrend = Array.from({length: 6}, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun"][i],
  readmissions: 8 + Math.round(Math.random()*12),
}));
