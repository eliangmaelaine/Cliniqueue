import { useState } from "react";
import ModalService from "../../modules/modal/modal";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ScheduleAppointment } from "../../services/appointment.service";
import DentalLoadingSpinner from "../../modules/loading/loading.module";

export default function CreateAppointment() {
  const [patientName, setPatientName] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [medications, setMedications] = useState("");
  const [allergies, setAllergies] = useState("");
  const [insuranceInfo, setInsuranceInfo] = useState("");
  const [notes, setNotes] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [dob, setDob] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState("");
  const [civilStatus, setCivilStatus] = useState("");
  const [email, setEmail] = useState("")

  const navigate = useNavigate();

  //Date validation helpers
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const getCurrentTimeString = () => new Date().toTimeString().slice(0, 5);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!date || !time) {
      alert("Please select both a valid date and time.");
      return;
    }

    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (selectedDateTime < now) {
      alert("The selected date and time cannot be in the past.");
      return;
    }

    const payload = {
      patientName,
      address,
      date,
      email,
      time,
      dob,
      age,
      gender,
      civilStatus,
      reason,
      medicalHistory,
      medications,
      allergies,
      insuranceInfo,
      notes,
      appointmentDateTime: `${date}T${time}`,
      createdAt: new Date().toISOString(),
      status: "Pending",
      hasInvoice: false
    };

    setIsLoading(true);

    //Call API to schedule appointment
    try {
      await ScheduleAppointment(payload);
      setIsLoading(false);
      setIsModalOpen(true);
    } catch (error: any) {
      setIsLoading(false);
      alert(error?.message || "Failed to schedule appointment.");
    }
  };

  const handleCancel = () => setIsCancelModalOpen(true);

  const confirmCancel = () => {
    setIsCancelModalOpen(false);
    navigate("/appointments");
  };

  //Age calculation based on DOB
  const calculateAge = (dobStr: string) => {
    if (!dobStr) return "";
    const today = new Date();
    const birthDate = new Date(dobStr);
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    return calculatedAge;
  };

  const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDob(value);
    setAge(calculateAge(value));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        {isLoading && <DentalLoadingSpinner show={isLoading} />}

        <button
          onClick={() => navigate("/appointments")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Appointments
        </button>

        <h1 className="text-3xl font-bold text-blue-700 mb-2">Create Appointment</h1>
        <p className="text-gray-600 mb-8">
          Fill out the form below to schedule a new dental appointment.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Patient Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Gender</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Address</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Date of Birth</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={dob}
                onChange={handleDobChange}
                max={todayStr}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Age</label>
              <input
                type="number"
                disabled
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 disabled:bg-gray-200"
                value={age}
                readOnly
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="text"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 disabled:bg-gray-200"
                value={email}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Reason for Visit</label>
              <textarea
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Allergies or Sensitivities</label>
              <textarea
                rows={5}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Preferred Date</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setTime("");
                }}
                min={todayStr}
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Time</label>
              <input
                type="time"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                disabled={!date}
                min={date === todayStr ? getCurrentTimeString() : undefined}
              />
              {date === todayStr && (
                <p className="text-xs text-gray-500 mt-1">
                  * Only future times today are available.
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Civil Status</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                value={civilStatus}
                onChange={(e) => setCivilStatus(e.target.value)}
                required
              >
                <option value="">Select Status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Medical History</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 resize-none"
                rows={4}
                value={medicalHistory}
                onChange={(e) => setMedicalHistory(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Current Medications</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 resize-none"
                rows={4}
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Insurance Info / Payment Notes</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 resize-none"
                rows={4}
                value={insuranceInfo}
                onChange={(e) => setInsuranceInfo(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Additional Notes</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 resize-none"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <div className="col-span-1 md:col-span-2 flex justify-end gap-4 mt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="w-48 px-6 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-48 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Schedule Appointment
            </button>
          </div>
        </form>

        {isModalOpen && (
          <ModalService
            header="Appointment Scheduled"
            subHeader="Success"
            bodyText={`Appointment for ${patientName} on ${date} at ${time} has been scheduled.`}
            buttonText="Close"
            onButtonClick={() => {
              setIsModalOpen(false);
              navigate("/appointments");
            }}
            readonly={false}
            showCancelButton={false}
          />
        )}

        {isCancelModalOpen && (
          <ModalService
            header="Are you sure?"
            subHeader="Cancel Appointment Creation"
            bodyText="Do you really want to cancel creating this appointment?"
            buttonText="Yes"
            onButtonClick={confirmCancel}
            readonly={false}
            showCancelButton={true}
            cancelButtonText="No"
            onCancelClick={() => setIsCancelModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
