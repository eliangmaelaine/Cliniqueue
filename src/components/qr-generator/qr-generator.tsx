import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { X } from 'lucide-react';

interface InvoiceQRCodeModalProps {
  onClose: () => void;
  appointmentId: string;
  amount: number;
}

export default function InvoiceQRCodeGenerator({
  onClose,
  appointmentId,
  amount,
}: InvoiceQRCodeModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const frontendBase = process.env.REACT_APP_FE_ROOT as string;


  useEffect(() => {
    const generateQR = async () => {
      setLoading(true);
      try {
        const qrPayload = `${frontendBase}/pay?id=${appointmentId}&amount=${amount}`;
        const dataUrl = await QRCode.toDataURL(qrPayload, { width: 500 });
        setQrDataUrl(dataUrl);
      } catch (err) {
        console.error('Failed to generate QR:', err);
      } finally {
        setLoading(false);
      }
    };

    generateQR();
  }, [appointmentId, amount]);

  const downloadQR = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `qr_${appointmentId}.png`;
    a.click();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 relative max-w-sm w-full">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 dark:text-gray-300"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">
          Payment QR Code
        </h2>

        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400">Generating QR...</p>
        ) : (
          <div className="flex flex-col items-center">
            <img src={qrDataUrl} alt="Payment QR" className="w-60 h-60 rounded-lg shadow mb-4" />
            <button
              onClick={downloadQR}
              className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow"
            >
              Download QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
