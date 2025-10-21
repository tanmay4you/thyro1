export interface Visit {
  id: string;
  date: string;
  feedback: string;
  followUpDate: string;
}

export interface Doctor {
  id: string;
  name: string;
  phone: string;
  location: string;
  visits: Visit[];
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  referringDoctorName: string;
  tests: string[];
  visitDate: string;
}

export enum View {
  Doctors = 'DOCTORS',
  Patients = 'PATIENTS',
  Export = 'EXPORT',
}