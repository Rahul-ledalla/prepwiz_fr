export default function AnalysisSummary({ session }) {
  const percentage =
    session.totalMarks > 0
      ? ((session.totalScore / session.totalMarks) * 100).toFixed(2)
      : 0;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Mock Summary</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <p className="text-gray-500 text-sm">Total Questions</p>
          <p className="text-lg font-medium">{session.questions.length}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Attempted</p>
          <p className="text-lg font-medium">{session.attemptedCount}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Total Marks</p>
          <p className="text-lg font-medium">{session.totalMarks}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Score</p>
          <p className="text-lg font-medium text-green-600">
            {session.totalScore}
          </p>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xl font-semibold">Percentage: {percentage}%</p>

        {session.autoSubmitted && (
          <p className="text-red-500 mt-2">Auto Submitted (Time Expired)</p>
        )}
      </div>
    </div>
  );
}
