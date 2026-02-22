export default function QuestionPalette({
  questions,
  answersMap,
  currentIndex,
  setCurrentIndex,
}) {
  const getStatusColor = (question) => {
    const answer = answersMap[question._id];

    if (answer?.markedForReview) return "bg-purple-500 text-white";

    if (answer?.answerText) return "bg-green-500 text-white";

    return "bg-gray-300";
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h4 className="font-semibold mb-4">Question Palette</h4>

      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, index) => (
          <button
            key={q._id}
            onClick={() => setCurrentIndex(index)}
            className={`p-2 rounded text-sm ${getStatusColor(q)} ${
              currentIndex === index ? "ring-2 ring-black" : ""
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
