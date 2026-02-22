export default function QuestionSelectorTable({
  questions,
  toggleQuestion,
  selectedQuestions,
}) {
  return (
    <div className="bg-white rounded shadow p-4">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th></th>
            <th>Question</th>
            <th>Marks</th>
          </tr>
        </thead>

        <tbody>
          {questions.map((q) => {
            const selected = selectedQuestions.find((sq) => sq._id === q._id);

            return (
              <tr key={q._id} className="border-t">
                <td className="p-2">
                  <input
                    type="checkbox"
                    checked={!!selected}
                    onChange={() => toggleQuestion(q)}
                  />
                </td>

                <td className="p-2">{q.questionText}</td>

                <td className="p-2 text-center">{q.marks}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
