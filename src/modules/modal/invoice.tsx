import { useEffect, useState } from "react";
import { Plus, Trash2, X, CreditCard } from "lucide-react";
import { GetInvoice, SaveInvoice } from "../../services/invoice.service";
import DentalLoadingSpinner from "../loading/loading.module";
import InvoiceQRCodeGenerator from "../../components/qr-generator/qr-generator";

interface InvoiceItem {
  name: string;
  price: number | string;
}

interface InvoiceModalProps {
  onClose: () => void;
  appointmentId?: string;
  existingInvoice?: any;
}

export default function InvoiceModal({ onClose, existingInvoice }: InvoiceModalProps) {
  const [companyName] = useState("Dental CliniQueue");
  const [companyAddress] = useState("Landbank cor Du Ek Sam, J.A. Clarin St., Tagbilaran City, Bohol 6313");
  const [companyContact] = useState("Cel. No.: +63 926-708-3044 | Email: dental-cliniqueue@gmail.com");

  const [clientName, setClientName] = useState(existingInvoice?.patientName || "");
  const [clientAddress, setClientAddress] = useState(existingInvoice?.address || "");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [items, setItems] = useState<InvoiceItem[]>([{ name: "", price: "" }]);
  const [saving, setSaving] = useState(false);
  const [paid, setPaid] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);

  const handleItemChange = (index: number, field: "name" | "price", value: string) => {
    const updated = [...items];
    if (field === "price") updated[index][field] = value === "" ? "" : Number(value); // OK
    else updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => setItems([...items, { name: "", price: "" }]);
  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

  const totalInclusive = items.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const subtotalExclVAT = totalInclusive / 1.12;
  const vat = totalInclusive - subtotalExclVAT;

  useEffect(() => {
    const fetchData = async () => {
      if (!existingInvoice?.id) return;
      try {
        const data = await GetInvoice(existingInvoice.id);
        if (!data) return;

        setClientName(data.clientName);
        setClientAddress(data.clientAddress);
        setInvoiceDate(data.invoiceDate);
        setItems(data.items);
        setPaid(data.paid);
      } catch (error) {
        console.error("Error fetching invoice:", error);
      }
    };
    fetchData();
  }, [existingInvoice?.id]);

  const handleSave = async () => {
    if (!clientName) return alert("Client name is required");
    if (items.length === 0) return alert("Add at least one item");

    const data = {
      id: existingInvoice?.id,
      clientName,
      clientAddress,
      invoiceDate,
      items,
      subtotalExclVAT,
      vat,
      totalInclusive,
      paid: false
    };

    setSaving(true);
    await SaveInvoice(data);
    setSaving(false);
    setTimeout(() => onClose(), 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start z-20 overflow-auto p-4">
      <DentalLoadingSpinner show={saving} />

      {/* QR Code Modal */}
      {showQRModal && (
        <InvoiceQRCodeGenerator
          appointmentId={existingInvoice?.id}
          amount={totalInclusive}
          onClose={() => setShowQRModal(false)}
        />
      )}

      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        >
          <X size={24} />
        </button>

        <div className="mb-4">
          <h1 className="text-2xl font-bold text-blue-700">{companyName}</h1>
          <p className="text-gray-600">{companyAddress}</p>
          <p className="text-gray-600">{companyContact}</p>
        </div>

        <div className="my-2">
          <p
            className={`w-1/4 ${paid ? "bg-green-400 text-green-800" : "bg-yellow-300 text-gray-600"} p-2 rounded`}
          >
            {paid ? "Payment Completed" : "Payment Pending"}
          </p>
        </div>

        <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold">Client Name</label>
            <input
              value={clientName}
              disabled
              className="w-full border p-2 rounded disabled:bg-gray-200"
              placeholder="Patient name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Client Address</label>
            <input
              value={clientAddress}
              disabled
              className="w-full border p-2 rounded disabled:bg-gray-200"
              placeholder="Patient address"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Invoice Date</label>
            <input
              type="date"
              value={invoiceDate}
              disabled
              className="w-full border p-2 rounded disabled:bg-gray-200"
            />
          </div>
        </div>



        {/* Items Table */}
        <div className="mb-4 overflow-x-auto">
          <table className="min-w-full border rounded">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2 text-left w-1/2">Item</th>
                <th className="px-4 py-2 text-left w-1/3">Price (VAT-inclusive)</th>
                <th className="px-4 py-2 text-center w-1/6">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx} className="border-b">
                  <td className="p-2">
                    <input
                      value={item.name}
                      onChange={e => handleItemChange(idx, "name", e.target.value)}
                      className="w-full border p-1 rounded"
                      placeholder="Treatment / Procedure"
                      disabled={existingInvoice?.hasInvoice}
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      value={item.price}
                      onChange={e => handleItemChange(idx, "price", e.target.value)}
                      className="w-full border p-1 rounded"
                      min={0}
                      placeholder="0.00"
                      disabled={existingInvoice?.hasInvoice}
                    />
                  </td>
                  <td className="px-4 py-2 text-center">
                    {!existingInvoice?.hasInvoice && (
                      <button
                        onClick={() => removeItem(idx)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!existingInvoice?.hasInvoice && (
            <button
              onClick={addItem}
              className="mt-3 flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              <Plus size={16} /> Add Item
            </button>
          )}
        </div>

        {/* Totals */}
        <div className="mb-4 flex flex-col items-end gap-2">
          <p className="text-gray-700">
            <span className="font-semibold">Subtotal (excl. VAT):</span> ₱{subtotalExclVAT.toFixed(2)}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">VAT (12%):</span> ₱{vat.toFixed(2)}
          </p>
          <p className="text-xl font-bold text-blue-700">
            <span className="font-semibold">Total (incl. VAT):</span> ₱{totalInclusive.toFixed(2)}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2">
          {!existingInvoice?.hasInvoice && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 shadow"
            >
              {saving ? "Saving..." : "Save Invoice"}
            </button>
          )}

          {(existingInvoice.hasInvoice && !paid) && (
            <button
              onClick={() => setShowQRModal(true)}
              className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 shadow"
            >
              <CreditCard size={18} /> Generate Payment QR
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
