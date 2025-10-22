import { Trash2 } from "lucide-react";

export default function AttendanceTable({ data }) {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-6 py-3">#</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Track</th>
            <th className="px-6 py-3">Phone</th>
            <th className="px-6 py-3">Email</th>
            <th className="px-6 py-3">Attendance %</th>
            <th className="px-6 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((student, i) => (
            <tr key={student.id} className="border-t hover:bg-gray-50">
              <td className="px-6 py-3">{i + 1}</td>
              <td className="px-6 py-3 font-semibold">{student.name}</td>
              <td className="px-6 py-3">{student.track}</td>
              <td className="px-6 py-3">{student.phone}</td>
              <td className="px-6 py-3">{student.email}</td>
              <td
                className={`px-6 py-3 font-semibold ${
                  student.attendance >= 80
                    ? "text-green-600"
                    : student.attendance >= 60
                    ? "text-yellow-500"
                    : "text-red-600"
                }`}
              >
                {student.attendance}%
              </td>
              <td className="px-6 py-3 text-center">
                <button className="text-red-600 hover:text-red-800">
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
