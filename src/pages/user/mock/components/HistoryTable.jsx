import { useNavigate } from "react-router-dom";

export default function HistoryTable({ sessions }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Exam</th>
            <th className="p-3 text-left">Paper</th>
            <th className="p-3 text-center">Score</th>
            <th className="p-3 text-center">%</th>
            <th className="p-3 text-center">Status</th>
            <th className="p-3 text-center">View</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map((session) => {
            const percentage =
              session.totalMarks > 0
                ? ((session.totalScore / session.totalMarks) * 100).toFixed(2)
                : 0;

            return (
              <tr key={session._id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  {new Date(session.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3">{session.exam?.name}</td>

                <td className="p-3">{session.paper?.name}</td>

                <td className="p-3 text-center font-medium">
                  {session.totalScore} / {session.totalMarks}
                </td>

                <td className="p-3 text-center">{percentage}%</td>

                <td className="p-3 text-center">
                  {session.evaluationStatus === "COMPLETED" ? (
                    <span className="text-green-600 font-medium">
                      Completed
                    </span>
                  ) : (
                    <span className="text-yellow-600 font-medium">
                      Processing
                    </span>
                  )}

                  {session.autoSubmitted && (
                    <div className="text-xs text-red-500">Auto</div>
                  )}
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() =>
                      navigate(`/dashboard/mock/analysis/${session._id}`)
                    }
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {sessions.length === 0 && (
        <div className="p-6 text-center text-gray-500">
          No mock attempts yet.
        </div>
      )}
    </div>
  );
}
