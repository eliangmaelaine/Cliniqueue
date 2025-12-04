import { useState } from "react";
import QRCode from "qrcode";

interface ReceiptModalProps {
  appointment: any;
  onClose: () => void;
}

export default function ReceiptModal({ appointment, onClose }: ReceiptModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!appointment) return null;

  const generateQR = async () => {
    setLoading(true);
    setQrDataUrl(null);

    try {
      const payload = JSON.stringify({
        id: appointment.id,
        patientName: appointment.patientName,
        date: appointment.date,
        time: appointment.time,
        status: appointment.status,
      });

      const qr = await QRCode.toDataURL(payload, { width: 250 });
      setQrDataUrl(qr);
    } catch (err) {
      console.error(err);
      alert("Failed to generate QR");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-20">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-800"
        >
          ✕
        </button>

        <h1 className="text-2xl font-bold text-blue-700 text-center mb-4">
          Appointment Receipt
        </h1>

        <div className="space-y-3 text-gray-700">
          <p><span className="font-semibold">Receipt ID:</span> {appointment.id}</p>
          <p><span className="font-semibold">Patient Name:</span> {appointment.patientName}</p>
          <p><span className="font-semibold">Date:</span> {appointment.date}</p>
          <p><span className="font-semibold">Time:</span> {appointment.time}</p>
          <p><span className="font-semibold">Notes:</span> {appointment.notes || "None"}</p>
          <p><span className="font-semibold">Status:</span> {appointment.status}</p>
        </div>

        <hr className="my-4" />

        <div className="flex justify-between items-center mt-6">
          {/* Left side: QR buttons */}
          <div className="flex gap-3">
            {qrDataUrl ? (
              <button
                onClick={() => {
                  const a = document.createElement("a");
                  a.href = qrDataUrl;
                  a.download = `receipt_${appointment.id}.png`;
                  a.click();
                }}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 shadow"
              >
                Download QR
              </button>
            ) : (
              <button
                onClick={generateQR}
                disabled={loading}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 shadow"
              >
                {loading ? "Generating..." : "Generate QR"}
              </button>
            )}
          </div>

          {/* Right side: Print and Close */}
          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 shadow"
            >
              Print
            </button>
            <button
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 shadow"
            >
              Close
            </button>
          </div>
        </div>


      </div>
    </div>
  );
}
