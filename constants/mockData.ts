export const SPECIALTIES = [
  'Dermatology',
  'Cosmetic Dermatology',
  'Laser Treatment',
  'Skin Allergy',
  'Autoimmune Skin Diseases',
  'Venereal Diseases',
  'Andrology',
  'Sexual Health',
  'Male Infertility',
] as const;

export type Specialty = typeof SPECIALTIES[number];

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: Specialty;
  date: string;
  time: string;
  status: 'reserved' | 'completed' | 'canceled';
  isEmergency: boolean;
  notes?: string;
}

export interface Report {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  title: string;
  summary: string;
  diagnosis: string;
  treatment: string;
  medications: Medication[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  type: 'tablet' | 'cream' | 'injection' | 'syrup';
  notes?: string;
}

export interface Payment {
  id: string;
  patientId: string;
  patientName: string;
  treatmentName: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending';
}

export interface Feedback {
  id: string;
  patientId: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Wahid Lotfy',
    specialty: 'Dermatology',
    date: getTodayDate(),
    time: '11:00',
    status: 'reserved',
    isEmergency: false,
  },
  {
    id: 'apt-2',
    patientId: 'patient-2',
    patientName: 'Michael Chen',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Wahid Lotfy',
    specialty: 'Laser Treatment',
    date: getTodayDate(),
    time: '14:00',
    status: 'reserved',
    isEmergency: false,
  },
  {
    id: 'apt-4',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Wahid Lotfy',
    specialty: 'Skin Allergy',
    date: getTodayDate(),
    time: '09:30',
    status: 'reserved',
    isEmergency: true,
  },
  {
    id: 'apt-3',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Wahid Lotfy',
    specialty: 'Cosmetic Dermatology',
    date: '2025-10-15',
    time: '10:30',
    status: 'completed',
    isEmergency: false,
    notes: 'Completed successfully. Follow-up recommended in 3 weeks.',
  },
];

export const MOCK_REPORTS: Report[] = [
  {
    id: 'rep-1',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Wahid Lotfy',
    date: '2025-10-15',
    title: 'Cosmetic Dermatology Consultation',
    summary: 'Patient presented with concerns about skin texture and fine lines. Recommended treatment plan initiated.',
    diagnosis: 'Mild photoaging with textural irregularities',
    treatment: 'Prescribed topical retinoid and chemical peel series. Patient advised to use SPF 50+ daily.',
    medications: [
      {
        id: 'med-1',
        name: 'Tretinoin 0.025%',
        dosage: 'Apply thin layer at night',
        type: 'cream',
        notes: 'Start with 2-3 times per week, gradually increase',
      },
      {
        id: 'med-2',
        name: 'Hyaluronic Acid Serum',
        dosage: 'Apply twice daily',
        type: 'cream',
      },
    ],
  },
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay-1',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    treatmentName: 'Cosmetic Dermatology Consultation',
    amount: 350,
    date: '2025-10-15',
    status: 'paid',
  },
  {
    id: 'pay-2',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    treatmentName: 'Chemical Peel Treatment',
    amount: 450,
    date: '2025-10-20',
    status: 'pending',
  },
];

export const MOCK_FEEDBACK: Feedback[] = [
  {
    id: 'fb-1',
    patientId: 'patient-1',
    patientName: 'Sarah Johnson',
    rating: 5,
    comment: 'Exceptional service! Dr. Lotfy was professional and caring. The clinic ambiance is very calming.',
    date: '2025-10-16',
  },
  {
    id: 'fb-2',
    patientId: 'patient-2',
    patientName: 'Michael Chen',
    rating: 5,
    comment: 'Best dermatology clinic I have ever visited. Highly recommend!',
    date: '2025-09-20',
  },
];

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
];

export function isTimeSlotAvailable(date: string, time: string): boolean {
  const existingAppointment = MOCK_APPOINTMENTS.find(
    apt => apt.date === date && apt.time === time && apt.status !== 'canceled'
  );
  return !existingAppointment;
}
