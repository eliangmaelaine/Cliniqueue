import React, { useState, ChangeEvent, FormEvent } from "react";
import { IAppointment } from "../../interfaces/appointment.interface";

interface EditAppointmentModalProps {
  appointment: IAppointment;
  onSave: (updated: IAppointment) => void;
  onClose: () => void;
}

const EditAppointmentModal: React.FC<EditAppointmentModalProps> = ({
  appointment,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState<IAppointment>(appointment);

  const editableFields = {
    patientName: false,
    date: true,
    time: true,
    dob: true,
    age: false,
    gender: true,
    civilStatus: true,

    reason: true,
    medicalHistory: true,
    medications: true,
    allergies: true,
    insuranceInfo: true,

    notes: true,
    status: true,

    appointmentDateTime: false,
    createdAt: false,
    createdDate: false,
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (!editableFields[name as keyof typeof editableFields]) return;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value, updatedAt: new Date().toISOString() };

      if (name === "dob") {
        updated.age = Number(calculateAge(value));
      }

      if (name === "date" || name === "time") {
        updated.appointmentDateTime = `${name === "date" ? value : prev.date}T${name === "time" ? value : prev.time
          }`;
      }

      return updated;
    });
  };

  const today = new Date();
  const minDate = today.toISOString().split("T")[0];

  const getMinTime = () => {
    if (formData.date === minDate) {
      const hours = today.getHours().toString().padStart(2, "0");
      const minutes = today.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    }
    return "00:00";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
    if (selectedDateTime < new Date()) {
      alert("Selected date and time cannot be in the past.");
      return;
    }

    await onSave(formData);
  };

  const calculateAge = (dob: string) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age.toString();
  };

  const inputClass = (field: keyof typeof editableFields) =>
    `border rounded-md p-2 ${editableFields[field] ? "bg-white" : "bg-gray-100"}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-25">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Patient Name</label>
              <input
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                disabled={!editableFields.patientName}
                className={inputClass("patientName")}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Date of Birth</label>
              <input
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                disabled={!editableFields.dob}
                className={inputClass("dob")}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Age</label>
              <input
                name="age"
                value={formData.age}
                disabled
                className={inputClass("age")}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                disabled={!editableFields.gender}
                className={inputClass("gender")}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Civil Status</label>
              <select
                name="civilStatus"
                value={formData.civilStatus}
                onChange={handleChange}
                disabled={!editableFields.civilStatus}
                className={inputClass("civilStatus")}
              >
                <option value="">Select Status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Widowed">Widowed</option>
                <option value="Divorced">Divorced</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  min={minDate}
                  onChange={handleChange}
                  disabled={!editableFields.date}
                  className={inputClass("date")}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Time</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  min={getMinTime()}
                  onChange={handleChange}
                  disabled={!editableFields.time}
                  className={inputClass("time")}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Reason</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                disabled={!editableFields.reason}
                className={inputClass("reason") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Medical History</label>
              <textarea
                name="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleChange}
                disabled={!editableFields.medicalHistory}
                className={inputClass("medicalHistory") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Medications</label>
              <textarea
                name="medications"
                value={formData.medications}
                onChange={handleChange}
                disabled={!editableFields.medications}
                className={inputClass("medications") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Allergies</label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
                disabled={!editableFields.allergies}
                className={inputClass("allergies") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Insurance Info</label>
              <textarea
                name="insuranceInfo"
                value={formData.insuranceInfo}
                onChange={handleChange}
                disabled={!editableFields.insuranceInfo}
                className={inputClass("insuranceInfo") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                disabled={!editableFields.notes}
                className={inputClass("notes") + " min-h-[70px]"}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={!editableFields.status}
                className={inputClass("status")}
              >
                <option value="Pending">Pending</option>
                <option value="Done">Done</option>
                <option value="Missed">Missed</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="p-2 w-32 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="p-2 w-32 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAppointmentModal;
