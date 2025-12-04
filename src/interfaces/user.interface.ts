export interface IUser {
  id: string;
  displayName: string;
  name: string;
  gender: string;
  dob: string;
  bloodType: string;
  address: string;
  contact: {
    email: string;
    mobileNo: string;
    phone: string;
  };
  emergencyContact: {
    name: string;
    mobileNo: string;
    relationship: string;
    address: string;
  };
  paymentInfo: {
    cardNo: string;
    expiresIn: string;
    expiryDateISO: string;
    cardHolder: string;
    issuingBank: string;
    cardType: string;
    billingAddress: string;
  };
  insuranceInfo: {
    provider: string;
    policyNo: string;
    coverage: string;
    expiryDate: string;
  };
  medicalLicense: {
    licenseNumber: string;
    issuedBy: string;
    validUntil: string;
  };
  medicalHistory: string;
  allergies: string;
  currentMedications: string;
  specialization: string;
  department: string;
  occupation: string;
  maritalStatus: string;
  nationality: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}
