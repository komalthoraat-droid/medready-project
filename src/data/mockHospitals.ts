export interface HospitalResource {
  total: number;
  available: number;
  predicted6h: number;
  predicted12h: number;
  predicted24h: number;
}

export interface BloodUnit {
  type: string;
  units: number;
  predicted6h: number;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: number; // km
  phone: string;
  emergencyPhone: string;
  readinessScore: number; // 0-100
  verifiedAt: string;
  verificationMethod: 'API' | 'ML-Verified' | 'Hospital-Updated';
  isAcceptingCritical: boolean;
  specializations: string[];
  beds: HospitalResource;
  icuBeds: HospitalResource;
  ventilators: HospitalResource;
  oxygenHours: number; // hours of supply remaining
  oxygenPredicted6h: number;
  bloodUnits: BloodUnit[];
  lat: number;
  lng: number;
}

export const hospitals: Hospital[] = [
  {
    id: '1',
    name: 'Apollo Multispeciality Hospital',
    address: '21 Greams Lane, Off Greams Road, Chennai',
    distance: 2.3,
    phone: '+91-44-2829-3333',
    emergencyPhone: '+91-44-2829-0000',
    readinessScore: 92,
    verifiedAt: '2 min ago',
    verificationMethod: 'API',
    isAcceptingCritical: true,
    specializations: ['Cardiology', 'Neurology', 'Trauma'],
    beds: { total: 500, available: 47, predicted6h: 52, predicted12h: 58, predicted24h: 45 },
    icuBeds: { total: 60, available: 8, predicted6h: 10, predicted12h: 7, predicted24h: 6 },
    ventilators: { total: 40, available: 12, predicted6h: 14, predicted12h: 11, predicted24h: 9 },
    oxygenHours: 72,
    oxygenPredicted6h: 68,
    bloodUnits: [
      { type: 'O+', units: 45, predicted6h: 42 },
      { type: 'O-', units: 12, predicted6h: 10 },
      { type: 'A+', units: 38, predicted6h: 35 },
      { type: 'A-', units: 6, predicted6h: 5 },
      { type: 'B+', units: 29, predicted6h: 27 },
      { type: 'B-', units: 4, predicted6h: 3 },
      { type: 'AB+', units: 15, predicted6h: 14 },
      { type: 'AB-', units: 3, predicted6h: 2 },
    ],
    lat: 13.0604,
    lng: 80.2496,
  },
  {
    id: '2',
    name: 'Fortis Malar Hospital',
    address: '52 1st Main Road, Adyar, Chennai',
    distance: 5.1,
    phone: '+91-44-4289-2222',
    emergencyPhone: '+91-44-4289-1111',
    readinessScore: 78,
    verifiedAt: '8 min ago',
    verificationMethod: 'ML-Verified',
    isAcceptingCritical: true,
    specializations: ['Cardiology', 'Orthopedics'],
    beds: { total: 300, available: 23, predicted6h: 28, predicted12h: 20, predicted24h: 18 },
    icuBeds: { total: 35, available: 3, predicted6h: 5, predicted12h: 2, predicted24h: 3 },
    ventilators: { total: 20, available: 5, predicted6h: 6, predicted12h: 4, predicted24h: 3 },
    oxygenHours: 48,
    oxygenPredicted6h: 44,
    bloodUnits: [
      { type: 'O+', units: 30, predicted6h: 27 },
      { type: 'O-', units: 5, predicted6h: 4 },
      { type: 'A+', units: 22, predicted6h: 20 },
      { type: 'A-', units: 3, predicted6h: 2 },
      { type: 'B+', units: 18, predicted6h: 16 },
      { type: 'B-', units: 2, predicted6h: 1 },
      { type: 'AB+', units: 8, predicted6h: 7 },
      { type: 'AB-', units: 1, predicted6h: 1 },
    ],
    lat: 13.0067,
    lng: 80.2572,
  },
  {
    id: '3',
    name: 'MIOT International',
    address: '4/112 Mount Poonamallee Road, Manapakkam',
    distance: 8.7,
    phone: '+91-44-4200-2288',
    emergencyPhone: '+91-44-4200-1100',
    readinessScore: 85,
    verifiedAt: '5 min ago',
    verificationMethod: 'Hospital-Updated',
    isAcceptingCritical: true,
    specializations: ['Orthopedics', 'Trauma', 'Neurosurgery'],
    beds: { total: 600, available: 65, predicted6h: 70, predicted12h: 60, predicted24h: 55 },
    icuBeds: { total: 80, available: 15, predicted6h: 18, predicted12h: 12, predicted24h: 10 },
    ventilators: { total: 50, available: 18, predicted6h: 20, predicted12h: 16, predicted24h: 14 },
    oxygenHours: 96,
    oxygenPredicted6h: 92,
    bloodUnits: [
      { type: 'O+', units: 55, predicted6h: 52 },
      { type: 'O-', units: 18, predicted6h: 16 },
      { type: 'A+', units: 42, predicted6h: 40 },
      { type: 'A-', units: 8, predicted6h: 7 },
      { type: 'B+', units: 35, predicted6h: 33 },
      { type: 'B-', units: 5, predicted6h: 4 },
      { type: 'AB+', units: 20, predicted6h: 19 },
      { type: 'AB-', units: 4, predicted6h: 3 },
    ],
    lat: 13.0145,
    lng: 80.1648,
  },
  {
    id: '4',
    name: 'Sri Ramachandra Medical Centre',
    address: 'Porur, Chennai',
    distance: 12.4,
    phone: '+91-44-4592-8500',
    emergencyPhone: '+91-44-4592-8000',
    readinessScore: 64,
    verifiedAt: '15 min ago',
    verificationMethod: 'ML-Verified',
    isAcceptingCritical: false,
    specializations: ['General Medicine', 'Pediatrics'],
    beds: { total: 350, available: 12, predicted6h: 15, predicted12h: 10, predicted24h: 8 },
    icuBeds: { total: 30, available: 1, predicted6h: 2, predicted12h: 0, predicted24h: 1 },
    ventilators: { total: 18, available: 2, predicted6h: 3, predicted12h: 1, predicted24h: 1 },
    oxygenHours: 24,
    oxygenPredicted6h: 20,
    bloodUnits: [
      { type: 'O+', units: 15, predicted6h: 12 },
      { type: 'O-', units: 2, predicted6h: 1 },
      { type: 'A+', units: 10, predicted6h: 8 },
      { type: 'A-', units: 1, predicted6h: 1 },
      { type: 'B+', units: 8, predicted6h: 6 },
      { type: 'B-', units: 1, predicted6h: 0 },
      { type: 'AB+', units: 3, predicted6h: 2 },
      { type: 'AB-', units: 0, predicted6h: 0 },
    ],
    lat: 13.0358,
    lng: 80.1413,
  },
  {
    id: '5',
    name: 'Kauvery Hospital',
    address: '199 Luz Church Road, Mylapore, Chennai',
    distance: 3.8,
    phone: '+91-44-4000-6000',
    emergencyPhone: '+91-44-4000-6111',
    readinessScore: 88,
    verifiedAt: '1 min ago',
    verificationMethod: 'API',
    isAcceptingCritical: true,
    specializations: ['Cardiology', 'Neurology', 'Oncology'],
    beds: { total: 250, available: 34, predicted6h: 38, predicted12h: 30, predicted24h: 28 },
    icuBeds: { total: 40, available: 7, predicted6h: 9, predicted12h: 6, predicted24h: 5 },
    ventilators: { total: 25, available: 9, predicted6h: 11, predicted12h: 8, predicted24h: 7 },
    oxygenHours: 60,
    oxygenPredicted6h: 56,
    bloodUnits: [
      { type: 'O+', units: 40, predicted6h: 37 },
      { type: 'O-', units: 10, predicted6h: 9 },
      { type: 'A+', units: 28, predicted6h: 25 },
      { type: 'A-', units: 4, predicted6h: 3 },
      { type: 'B+', units: 22, predicted6h: 20 },
      { type: 'B-', units: 3, predicted6h: 2 },
      { type: 'AB+', units: 12, predicted6h: 11 },
      { type: 'AB-', units: 2, predicted6h: 2 },
    ],
    lat: 13.0339,
    lng: 80.2676,
  },
];

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  hospitalId?: string;
  timestamp: string;
}

export const alerts: Alert[] = [
  {
    id: 'a1',
    type: 'critical',
    title: 'ICU Beds Critical',
    message: 'Sri Ramachandra Medical Centre has only 1 ICU bed remaining. AI predicts 0 availability in 12 hours.',
    hospitalId: '4',
    timestamp: '2 min ago',
  },
  {
    id: 'a2',
    type: 'warning',
    title: 'Blood Supply Low',
    message: 'O- blood type running low across 3 hospitals. Consider emergency blood drive.',
    timestamp: '15 min ago',
  },
  {
    id: 'a3',
    type: 'info',
    title: 'Resource Sharing Request',
    message: 'Fortis Malar requested 10 units of O- blood from Apollo. Pending approval.',
    hospitalId: '2',
    timestamp: '28 min ago',
  },
  {
    id: 'a4',
    type: 'warning',
    title: 'Oxygen Supply Alert',
    message: 'Sri Ramachandra down to 24hrs oxygen supply. AI predicts depletion risk within 30 hours.',
    hospitalId: '4',
    timestamp: '45 min ago',
  },
];
