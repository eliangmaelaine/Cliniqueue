export interface IAppointment {
  id: string;
  patientName: string;
  date: string;
  time: string;
  dob: string;
  age: number;
  gender: string;
  civilStatus: string;

  reason: string;
  medicalHistory: string;
  medications: string;
  allergies: string;
  insuranceInfo: string;
  notes: string;

  appointmentDateTime: string;
  createdAt: string;
  createdDate: string;
  updatedAt: any;

  status: string;
  hasInvoice: boolean;
}
