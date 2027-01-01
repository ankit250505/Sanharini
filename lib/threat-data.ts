export type ThreatSeverity = "Critical" | "High" | "Moderate" | "Low"

export type ThreatCategory =
  | "UPI / Payment Fraud"
  | "Phishing"
  | "OTP Scam"
  | "Fake KYC"
  | "Investment Fraud"
  | "Fake Loan"
  | "Impersonation"
  | "Crypto Scam"

export interface CityLocation {
  id: string
  name: string
  region: string
  latitude: number
  longitude: number
  reports: number
  severity: ThreatSeverity
  category: ThreatCategory
}

export interface ThreatEvent {
  id: string
  cityId: string
  category: ThreatCategory
  reports: number
  severity: ThreatSeverity
  timestamp: string
}

export interface ThreatDistribution {
  category: ThreatCategory
  count: number
  percentage: number
  color: string
}

export const THREAT_CATEGORIES: ThreatCategory[] = [
  "UPI / Payment Fraud",
  "Phishing",
  "OTP Scam",
  "Fake KYC",
  "Investment Fraud",
  "Fake Loan",
  "Impersonation",
  "Crypto Scam",
]

export const SEVERITY_COLORS: Record<ThreatSeverity, string> = {
  Critical: "#9A3A32",
  High: "#C0614F",
  Moderate: "#C58A3A",
  Low: "#71805A",
}

export const CATEGORY_COLORS: Record<ThreatCategory, string> = {
  "UPI / Payment Fraud": "#9A3A32",
  Phishing: "#C0614F",
  "OTP Scam": "#C58A3A",
  "Fake KYC": "#A87343",
  "Investment Fraud": "#7D6A50",
  "Fake Loan": "#71805A",
  Impersonation: "#5E786E",
  "Crypto Scam": "#68758A",
}

export const CITY_LOCATIONS: CityLocation[] = [
  { id: "srinagar", name: "Srinagar", region: "Jammu & Kashmir", latitude: 34.0837, longitude: 74.7973, reports: 86, severity: "Moderate", category: "Phishing" },
  { id: "chandigarh", name: "Chandigarh", region: "Chandigarh", latitude: 30.7333, longitude: 76.7794, reports: 72, severity: "Low", category: "Fake KYC" },
  { id: "new-delhi", name: "New Delhi", region: "Delhi", latitude: 28.6139, longitude: 77.209, reports: 284, severity: "Critical", category: "UPI / Payment Fraud" },
  { id: "jaipur", name: "Jaipur", region: "Rajasthan", latitude: 26.9124, longitude: 75.7873, reports: 118, severity: "High", category: "OTP Scam" },
  { id: "lucknow", name: "Lucknow", region: "Uttar Pradesh", latitude: 26.8467, longitude: 80.9462, reports: 104, severity: "Moderate", category: "Fake Loan" },
  { id: "patna", name: "Patna", region: "Bihar", latitude: 25.5941, longitude: 85.1376, reports: 92, severity: "Moderate", category: "Investment Fraud" },
  { id: "guwahati", name: "Guwahati", region: "Assam", latitude: 26.1445, longitude: 91.7362, reports: 68, severity: "Low", category: "Impersonation" },
  { id: "ahmedabad", name: "Ahmedabad", region: "Gujarat", latitude: 23.0225, longitude: 72.5714, reports: 156, severity: "High", category: "Crypto Scam" },
  { id: "bhopal", name: "Bhopal", region: "Madhya Pradesh", latitude: 23.2599, longitude: 77.4126, reports: 88, severity: "Moderate", category: "Phishing" },
  { id: "indore", name: "Indore", region: "Madhya Pradesh", latitude: 22.7196, longitude: 75.8577, reports: 96, severity: "Moderate", category: "UPI / Payment Fraud" },
  { id: "kolkata", name: "Kolkata", region: "West Bengal", latitude: 22.5726, longitude: 88.3639, reports: 174, severity: "High", category: "Fake KYC" },
  { id: "surat", name: "Surat", region: "Gujarat", latitude: 21.1702, longitude: 72.8311, reports: 112, severity: "Moderate", category: "Investment Fraud" },
  { id: "mumbai", name: "Mumbai", region: "Maharashtra", latitude: 19.076, longitude: 72.8777, reports: 312, severity: "Critical", category: "Impersonation" },
  { id: "pune", name: "Pune", region: "Maharashtra", latitude: 18.5204, longitude: 73.8567, reports: 138, severity: "High", category: "OTP Scam" },
  { id: "hyderabad", name: "Hyderabad", region: "Telangana", latitude: 17.385, longitude: 78.4867, reports: 196, severity: "High", category: "Crypto Scam" },
  { id: "bhubaneswar", name: "Bhubaneswar", region: "Odisha", latitude: 20.2961, longitude: 85.8245, reports: 74, severity: "Low", category: "Phishing" },
  { id: "bengaluru", name: "Bengaluru", region: "Karnataka", latitude: 12.9716, longitude: 77.5946, reports: 226, severity: "Critical", category: "Investment Fraud" },
  { id: "chennai", name: "Chennai", region: "Tamil Nadu", latitude: 13.0827, longitude: 80.2707, reports: 164, severity: "High", category: "UPI / Payment Fraud" },
  { id: "coimbatore", name: "Coimbatore", region: "Tamil Nadu", latitude: 11.0168, longitude: 76.9558, reports: 82, severity: "Moderate", category: "Fake Loan" },
  { id: "kochi", name: "Kochi", region: "Kerala", latitude: 9.9312, longitude: 76.2673, reports: 78, severity: "Low", category: "OTP Scam" },
]

export const INITIAL_EVENTS: ThreatEvent[] = [
  { id: "evt-001", cityId: "new-delhi", category: "UPI / Payment Fraud", reports: 284, severity: "Critical", timestamp: "2027-01-01T16:11:42+05:30" },
  { id: "evt-002", cityId: "mumbai", category: "Impersonation", reports: 312, severity: "Critical", timestamp: "2027-01-01T16:10:18+05:30" },
  { id: "evt-003", cityId: "bengaluru", category: "Investment Fraud", reports: 226, severity: "Critical", timestamp: "2027-01-01T16:08:55+05:30" },
  { id: "evt-004", cityId: "kolkata", category: "Fake KYC", reports: 174, severity: "High", timestamp: "2027-01-01T16:06:31+05:30" },
  { id: "evt-005", cityId: "hyderabad", category: "Crypto Scam", reports: 196, severity: "High", timestamp: "2027-01-01T16:04:47+05:30" },
  { id: "evt-006", cityId: "jaipur", category: "OTP Scam", reports: 118, severity: "High", timestamp: "2027-01-01T16:02:09+05:30" },
]

export const INITIAL_CATEGORY_COUNTS: Record<ThreatCategory, number> = {
  "UPI / Payment Fraud": 284,
  Phishing: 166,
  "OTP Scam": 210,
  "Fake KYC": 174,
  "Investment Fraud": 226,
  "Fake Loan": 140,
  Impersonation: 312,
  "Crypto Scam": 196,
}
