import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { GetInvoice } from "../../services/invoice.service";
import { SubmitPayment } from "../../services/payment.service";
import DentalLoadingSpinner from "../../modules/loading/loading.module";

interface InvoiceItem {
  name: string;
  price: number;
}

interface InvoiceData {
  id: string;
  clientName: string;
  clientAddress: string;
  invoiceDate: string;
  items: InvoiceItem[];
  subtotalExclVAT: number;
  vat: number;
  totalInclusive: number;
}

export default function PayPage() {
  const location = useLocation();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [paid, setPaid] = useState(false);
  const [id, setId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const invoiceId = params.get("id") || "";
    setId(invoiceId);

    const fetchData = async () => {
      if (!invoiceId) return;
      try {
        const response = await GetInvoice(invoiceId);
        if (response) {
          setInvoice(response);
          setPaid(response.paid)
        }
      } catch (error) {
        console.error("Error fetching invoice:", error);
      }
    };
    fetchData();
  }, [location.search]);

  const handlePay = async () => {
    try {
      setPaid(true);
      setIsLoading(true)
      const data = {
        id,
        invoice: {
          ...invoice,
          paid: true
        },
        paid
      }
      await SubmitPayment(data)
      setIsLoading(false)
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }

  };

  const formatAmount = (num: number) =>
    num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="max-w-lg mx-auto mt-12 p-8 bg-white rounded-2xl shadow-lg">
      <DentalLoadingSpinner show={isLoading} />
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">Payment Page</h1>
      {!paid ? (
        <>
          {invoice ? (
            <div className="space-y-6">
              <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                <p
                  className={`${paid ? "bg-green-400 text-green-800" : "bg-yellow-300 text-gray-600"} p-2 rounded text-xs w-4/12`}
                >
                  {paid ? "Payment Completed" : "Payment Pending"}
                </p>
                <p className="text-lg text-gray-800 mb-1">
                  <span className="font-semibold">Client:</span> {invoice.clientName}
                </p>
                <p className="text-sm text-gray-500 mb-1">
                  <span className="font-semibold">Address:</span> {invoice.clientAddress}
                </p>
                <p className="text-sm text-gray-500 mb-2">
                  <span className="font-semibold">Invoice Date:</span> {invoice.invoiceDate}
                </p>

                <div className="border-t border-gray-200 pt-2">
                  {invoice.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-1 text-gray-700">
                      <span>{item.name}</span>
                      <span>₱{formatAmount(item.price)}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-2 pt-2 text-gray-800">
                    <div className="flex justify-between py-1 text-sm">
                      <span>Subtotal:</span>
                      <span>₱{formatAmount(invoice.subtotalExclVAT)}</span>
                    </div>
                    <div className="flex justify-between py-1 text-sm">
                      <span>VAT:</span>
                      <span>₱{formatAmount(invoice.vat)}</span>
                    </div>
                    <div className="flex justify-between py-1 font-bold">
                      <span>Total:</span>
                      <span>₱{formatAmount(invoice.totalInclusive)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {!paid && (
                <button
                  onClick={handlePay}
                  disabled={invoice.totalInclusive === 0}
                  className={`w-full py-3 px-4 text-white font-semibold rounded-lg shadow-md transition ${invoice.totalInclusive === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                >
                  {invoice.totalInclusive === 0 ? "Invalid Amount" : "Pay Now"}
                </button>
              )}
            </div>
          ) : (
            <p className="text-center text-gray-500">Loading invoice...</p>
          )}
        </>
      ) : (
        <div className="p-6 text-center">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">Payment Successful!</h2>
          <p className="text-gray-700">
            Thank you for your payment of ₱{formatAmount(invoice?.totalInclusive || 0)}.
          </p>
        </div>
      )}
    </div>
  );
}
