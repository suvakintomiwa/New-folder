import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function ExportButton({ data }) {
  const handleExport = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "attendance_report.xlsx");
  };

  return (
    <button
      onClick={handleExport}
      className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
    >
      Export
    </button>
  );
}
