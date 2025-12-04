import React from "react";
import { IAppointment } from "../../interfaces/appointment.interface";

interface ViewAppointmentModalProps {
  appointment: IAppointment;
  onClose: () => void;
}

const ViewAppointmentModal: React.FC<ViewAppointmentModalProps> = ({
  appointment,
  onClose,
}) => {
  if (!appointment) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          Appointment Details
        </h2>
        <p className="text-gray-500 mb-4">
          Patient: <span className="font-semibold">{appointment.patientName}</span>
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-500">Date</label>
            <p className="text-gray-800 font-medium">{appointment.date}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Time</label>
            <p className="text-gray-800 font-medium">{appointment.time}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Reason</label>
            <p className="text-gray-800">{appointment.reason || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Medical History</label>
            <p className="text-gray-800">{appointment.medicalHistory || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Medications</label>
            <p className="text-gray-800">{appointment.medications || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Allergies</label>
            <p className="text-gray-800">{appointment.allergies || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Insurance Info</label>
            <p className="text-gray-800">{appointment.insuranceInfo || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Notes</label>
            <p className="text-gray-800">{appointment.notes || "—"}</p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Status</label>
            <p className="capitalize font-semibold text-blue-600">
              {appointment.status}
            </p>
          </div>

          <div>
            <label className="block text-sm text-gray-500">Created At</label>
            <p className="text-gray-800">
              {new Date(appointment.createdAt).toLocaleString()}
            </p>
          </div>

          <div className={appointment.updatedAt ? "" : "hidden"}>
            <label className="block text-sm text-gray-500">Updated At</label>
            <p className="text-gray-800">
              {new Date(appointment.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewAppointmentModal;
