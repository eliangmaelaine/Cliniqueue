import { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginBgImage from "../../assets/images/loginbg.png";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import {
  User,
  Phone,
  HeartPulse,
  ShieldCheck,
  CreditCard,
  AlertCircle,
  LogOut,
} from "lucide-react";
import { CompleteRegistration, GetInternalUserData } from "../../services/user.service";
import { secureStorage } from "../../services/securestorage.service";

export default function SignUp() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ---- FORM STATES ----
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [dob, setDob] = useState("");
  const [policyNo, setPolicyNo] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [expiresIn, setExpiresIn] = useState("");
  const [expiryDateISO, setExpiryDateISO] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [issuingBank, setIssuingBank] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyMobile, setEmergencyMobile] = useState("");
  const [relationship, setRelationship] = useState("");

  const handleLogout = async () => {
    setIsLoading(true);
    secureStorage.clear();
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    navigate("/login");
  };


  const handleSubmit = async (e: React.FormEvent) => {
    const id = secureStorage.get("localId")
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const payload = {
      id,
      name,
      displayName: name,
      gender,
      bloodType,
      requestDate: new Date().toISOString(),
      contact: { email, mobileNo },
      medicalLicense: { licenseNumber },
      address,
      dob,
      insuranceInfo: { policyNo },
      medicalHistory,
      paymentInfo: {
        expiresIn,
        expiryDateISO,
        cardHolder,
        issuingBank,
      },
      emergencyContact: {
        name: emergencyName,
        mobileNo: emergencyMobile,
        relationship,
      },
    };

    try {
      await CompleteRegistration(payload);

      const userData = await GetInternalUserData({
        id: secureStorage.get('localId'),
      });

      secureStorage.set("account", JSON.stringify(userData));

      setIsLoading(false);
      navigate("/");
    } catch {
      setIsLoading(false);
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
      {isLoading && <DentalLoadingSpinner show={isLoading} />}

      <div
        className="absolute md:left-0 md:bottom-0 md:h-full md:w-1/2 w-full h-1/2 bg-cover bg-center opacity-90"
        style={{ backgroundImage: `url(${loginBgImage})` }}
      />

      <div className="absolute left-0 top-0 h-full w-full md:w-1/2 bg-gradient-to-r from-white/80 to-transparent" />

      <div className="relative z-10 bg-white/95 backdrop-blur-lg shadow-2xl rounded-3xl p-10 md:p-12 w-11/12 md:w-full max-w-4xl border border-gray-200 mt-8 md:mt-20 mb-8 md:mb-0">

        {/* LOGOUT BUTTON */}
        <div className="flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition-all p-2 rounded-xl hover:bg-red-100"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        <h1 className="text-4xl font-extrabold text-blue-700 text-center mb-2 tracking-tight">
          Dental CliniQueue
        </h1>

        <p className="text-gray-600 text-center mb-10 text-lg">
          Staff Registration Portal — Complete Your Profile
        </p>

        <form onSubmit={handleSubmit} className="space-y-10">
          <SectionTitle icon={<User size={22} />} title="Personal Information" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input placeholder="Full Name" value={name} setValue={setName} required />

            <Select
              label="Gender"
              value={gender}
              setValue={setGender}
              options={["Male", "Female", "Other"]}
            />

            <Select
              label="Blood Type"
              value={bloodType}
              setValue={setBloodType}
              options={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]}
            />

            <Input type="date" placeholder="Birthdate" value={dob} setValue={setDob} />

            <Input
              className="md:col-span-2"
              placeholder="Home Address"
              value={address}
              setValue={setAddress}
            />
          </div>

          <SectionTitle icon={<Phone size={22} />} title="Contact Details" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input type="email" placeholder="Email Address" value={email} setValue={setEmail} required />
            <Input placeholder="Mobile Number" value={mobileNo} setValue={setMobileNo} />
          </div>

          <SectionTitle icon={<ShieldCheck size={22} />} title="Medical License" />
          <Input placeholder="License Number" value={licenseNumber} setValue={setLicenseNumber} />

          <SectionTitle icon={<ShieldCheck size={22} />} title="Insurance Information" />
          <Input placeholder="Policy Number" value={policyNo} setValue={setPolicyNo} />

          <SectionTitle icon={<HeartPulse size={22} />} title="Medical History" />
          <textarea
            className="input-styled w-full min-h-[140px] h-auto"
            placeholder="List previous medical conditions"
            value={medicalHistory}
            onChange={(e) => setMedicalHistory(e.target.value)}
          />

          <SectionTitle icon={<CreditCard size={22} />} title="Payment Information" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input placeholder="Expires In" value={expiresIn} setValue={setExpiresIn} />
            <Input type="date" placeholder="Expiry Date" value={expiryDateISO} setValue={setExpiryDateISO} />
            <Input placeholder="Cardholder Name" value={cardHolder} setValue={setCardHolder} />
            <Input placeholder="Issuing Bank" value={issuingBank} setValue={setIssuingBank} />
          </div>

          <SectionTitle icon={<AlertCircle size={22} />} title="Emergency Contact" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input placeholder="Contact Name" value={emergencyName} setValue={setEmergencyName} />
            <Input placeholder="Contact Mobile" value={emergencyMobile} setValue={setEmergencyMobile} />

            <Select
              className="md:col-span-2"
              label="Relationship"
              value={relationship}
              setValue={setRelationship}
              options={[
                "Parent",
                "Sibling",
                "Spouse",
                "Child",
                "Relative",
                "Friend",
                "Guardian",
              ]}
            />
          </div>

          {error && <p className="text-center text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
}

function SectionTitle({ icon, title }: any) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="text-blue-600">{icon}</div>
      <h2 className="text-xl font-bold text-blue-700">{title}</h2>
    </div>
  );
}

function Input({ placeholder, value, setValue, className = "", ...rest }: any) {
  return (
    <input
      {...rest}
      className={`input-styled h-14 text-lg px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

function Select({ label, value, setValue, options, className = "" }: any) {
  return (
    <select
      className={`input-styled h-14 text-lg px-4 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 ${className}`}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    >
      <option value="">{label}</option>
      {options.map((opt: string) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
