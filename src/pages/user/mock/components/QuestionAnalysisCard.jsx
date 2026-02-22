export default function QuestionAnalysisCard({ index, answer }) {
  return (
    <div className="bg-white p-5 rounded shadow">
      <h3 className="font-semibold mb-2">Question {index}</h3>

      <p className="text-gray-700 mb-3">{answer.question.questionText}</p>

      <div className="grid md:grid-cols-3 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Marks:</span> {answer.score} /{" "}
          {answer.question.marks}
        </div>

        <div>
          <span className="text-gray-500">Time Spent:</span>{" "}
          {Math.floor(answer.timeSpentSeconds / 60)} min
        </div>

        <div>
          <span className="text-gray-500">Evaluation:</span> {answer.status}
        </div>
      </div>

      {answer.aiRemarks && (
        <div className="mt-4 bg-gray-100 p-3 rounded text-sm">
          <strong>AI Feedback:</strong>
          <p className="mt-1">{answer.aiRemarks}</p>
        </div>
      )}
    </div>
  );
}
