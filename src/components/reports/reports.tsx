import { useState, useEffect } from "react";
import { BarChart2, Calendar, FileText, Home, CheckCircle } from "lucide-react";
import ModalService from "../../modules/modal/modal";
import { useNavigate } from "react-router-dom";
import { GetAllPatientsData } from "../../services/patients.service";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { GetTotalTodayAppointments } from "../../services/home.service";
import { GetAllAppointments } from "../../services/appointment.service";

declare module "jspdf" {
  interface jsPDF {
    lastAutoTable?: { finalY: number };
  }
}

export default function Reports() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [isLoading, setIsLoading] = useState(false);
  const [noRecordFound, setNoRecordFound] = useState(false);
  const [reportData, setReportData] = useState({
    dailyAppointments: 0,
    totalPatients: 0,
    totalAppointments: 0,
    patientsList: [] as any[],
    appointmentsList: [] as any[],
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      setIsLoading(true);

      const today = new Date();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      const year = today.getFullYear();
      const formattedDate = `${year}-${month}-${day}`;

      const appointmentToday = await GetTotalTodayAppointments(formattedDate);
      const patientsData = await GetAllPatientsData();
      const appointments = await GetAllAppointments();

      const patientsArray = patientsData?.data || [];
      const totalAppointments = appointments.length;

      setNoRecordFound(patientsArray.length === 0);

      const data = {
        dailyAppointments: appointmentToday.totalTodayAppointmentCount,
        totalPatients: patientsArray.length,
        totalAppointments: totalAppointments,
        patientsList: patientsArray.map((p: any) => ({
          name: p.name,
          dob: p.dob,
          gender: p.gender,
          civilStatus: p.civilStatus,
        })),
        appointmentsList: appointments.map((a: any) => ({
          patientName: a.patientName,
          date: a.date,
          time: a.time,
          reason: a.reason,
          status: a.status,
        })),
      };

      setReportData(data);
    } catch (error) {
      setNoRecordFound(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleExport = () => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const year = today.getFullYear();
    const formattedDate = `${year}-${month}-${day}`;

    if (!reportData || reportData.totalPatients === 0) {
      alert("No data to export");
      return;
    }

    const summaryData = [
      ["Metric", "Value"],
      ["Appointments Today", reportData.dailyAppointments],
      ["Total Patients", reportData.totalPatients],
      ["Total Appointments", reportData.totalAppointments],
    ];

    const patientDetails = reportData.patientsList.map((p) => [
      p.name,
      p.dob,
      p.gender,
      p.civilStatus,
    ]);

    const appointmentDetails = reportData.appointmentsList.map((a) => [
      a.patientName,
      a.date,
      a.time,
      a.reason,
      a.status,
    ]);

    switch (exportFormat.toLowerCase()) {
      case "pdf":
        exportPDF(summaryData, patientDetails, appointmentDetails, formattedDate);
        break;
      case "excel":
        exportExcel(summaryData, patientDetails, appointmentDetails, formattedDate);
        break;
      case "word":
        exportWord(summaryData, patientDetails, appointmentDetails, formattedDate);
        break;
      default:
        alert("Unsupported export format");
    }
  };

  const exportPDF = (summary: any[], patients: any[], appointments: any[], date: any) => {
    const doc = new jsPDF();
    doc.text("Clinic Summary Report", 14, 15);
    autoTable(doc, { head: [summary[0]], body: summary.slice(1), startY: 20 });

    if (patients.length > 0) {
      autoTable(doc, {
        head: [["Name", "DOB", "Gender", "Civil Status"]],
        body: patients,
        startY: doc.lastAutoTable?.finalY ? doc.lastAutoTable.finalY + 10 : 40,
      });
    }

    if (appointments.length > 0) {
      autoTable(doc, {
        head: [["Patient", "Date", "Time", "Reason", "Status"]],
        body: appointments,
        startY: doc.lastAutoTable?.finalY
          ? doc.lastAutoTable.finalY + 10
          : 40,
      });
    }

    doc.save(`${date}_CliniQueueReport.pdf`);
  };

  const exportExcel = (summary: any[], patients: any[], appointments: any[], date: any) => {
    const workbook = XLSX.utils.book_new();

    const summarySheet = XLSX.utils.aoa_to_sheet(summary);
    XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");

    if (patients.length > 0) {
      const patientSheet = XLSX.utils.aoa_to_sheet([
        ["Name", "DOB", "Gender", "Civil Status"],
        ...patients,
      ]);
      XLSX.utils.book_append_sheet(workbook, patientSheet, "Patients");
    }

    if (appointments.length > 0) {
      const appointmentSheet = XLSX.utils.aoa_to_sheet([
        ["Patient", "Date", "Time", "Reason", "Status"],
        ...appointments,
      ]);
      XLSX.utils.book_append_sheet(workbook, appointmentSheet, "Appointments");
    }

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, `${date}_CliniQueueReport.xlsx`);
  };

  const exportWord = (summary: any[], patients: any[], appointments: any[], date: any) => {
    const sections = [
      {
        children: [
          new Paragraph({ text: "Clinic Summary Report", heading: "Heading1" }),
          ...summary.map(
            ([metric, value]) =>
              new Paragraph({
                children: [
                  new TextRun({ text: `${metric}: `, bold: true }),
                  new TextRun({ text: `${value}` }),
                ],
              })
          ),
        ],
      },
    ];

    if (patients.length > 0) {
      sections.push({
        children: [
          new Paragraph({ text: "Patient Details", heading: "Heading2" }),
          ...patients.map(
            ([name, dob, gender, status]) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Name: ${name}, DOB: ${dob}, Gender: ${gender}, Status: ${status}`,
                  }),
                ],
              })
          ),
        ],
      });
    }

    if (appointments.length > 0) {
      sections.push({
        children: [
          new Paragraph({ text: "Appointment Details", heading: "Heading2" }),
          ...appointments.map(
            ([patient, date, time, reason, status]) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Patient: ${patient}, Date: ${date}, Time: ${time}, Reason: ${reason}, Status: ${status}`,
                  }),
                ],
              })
          ),
        ],
      });
    }

    const doc = new Document({ sections });
    Packer.toBlob(doc).then((blob) => {
      saveAs(blob, `${date}_CliniQueueReport.docx`);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </button>

        <header className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-purple-700">
            Clinic Reports Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Analyze clinic performance, appointments, and patient statistics.
          </p>
        </header>

        {isLoading && (
          <p className="text-center text-gray-500 mt-20">Loading data...</p>
        )}
        {!isLoading && noRecordFound && (
          <p className="text-center text-gray-500 mt-20">
            No patient records found.
          </p>
        )}

        {!isLoading && !noRecordFound && (
          <div className="grid sm:grid-cols-3 lg:grid-cols-3 gap-6 justify-center">
            <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-start gap-2">
              <Calendar className="w-8 h-8 text-purple-600" />
              <h3 className="text-gray-800 font-bold text-lg">Appointments Today</h3>
              <p className="text-gray-600 text-sm">
                {reportData.dailyAppointments} scheduled
              </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-start gap-2">
              <BarChart2 className="w-8 h-8 text-purple-600" />
              <h3 className="text-gray-800 font-bold text-lg">Total Patients</h3>
              <p className="text-gray-600 text-sm">
                {reportData.totalPatients} registered
              </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-start gap-2">
              <CheckCircle className="w-8 h-8 text-purple-600" />
              <h3 className="text-gray-800 font-bold text-lg">Total Appointments</h3>
              <p className="text-gray-600 text-sm">
                {reportData.totalAppointments} patients served
              </p>
            </div>
          </div>
        )}

        {!isLoading && !noRecordFound && (
          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <FileText className="w-6 h-6 text-purple-600" />
              <label className="font-medium text-gray-700">Export Reports as:</label>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              >
                <option value="pdf">PDF</option>
                <option value="word">Word</option>
                <option value="excel">Excel</option>
              </select>
            </div>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Export
            </button>
          </div>
        )}

        {!isLoading && !noRecordFound && (
          <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-xl shadow-md flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mt-6">
            <div>
              <h3 className="text-lg font-semibold text-purple-700 mb-2">
                Reporting Tips
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                Regularly review clinic reports to optimize appointments, revenue, and patient care. Use the dashboard to identify peak times and ensure resource allocation is efficient.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-4 sm:mt-0 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Learn More
            </button>
          </div>
        )}

        {isModalOpen && (
          <ModalService
            header="Reports Information"
            subHeader="Tips & Insights"
            bodyText="• Track appointments daily and monthly to identify trends.\n• Monitor revenue to detect growth or dips.\n• Use patient registration stats to plan resources.\n• Compare with previous months for better insights."
            buttonText="Got it!"
            onButtonClick={() => setIsModalOpen(false)}
            onClose={() => setIsModalOpen(false)}
            readonly={false}
          />
        )}
      </div>
    </div>
  );
}
