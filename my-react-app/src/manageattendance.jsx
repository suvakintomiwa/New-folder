import { useState } from "react";
import { attendanceData } from "../data/attendanceData";
import AttendanceTable from "../components/AttendanceTable";
import ExportButton from "../components/ExportButton";

export default function ManageAttendance() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(attendanceData);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    setFilteredData(
      attendanceData.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.email.toLowerCase().includes(term)
      )
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-orange-600">
          Manage Attendance
        </h1>
        <ExportButton data={filteredData} />
      </div>

      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full md:w-1/3 px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <AttendanceTable data={filteredData} />
    </div>
  );
}
