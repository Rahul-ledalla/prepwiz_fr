export default function MockBuilderSummary({ totalMarks, count, onCreate }) {
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-center">
      <div>
        <p>
          Questions Selected: <strong>{count}</strong>
        </p>
        <p>
          Total Marks: <strong>{totalMarks}</strong>
        </p>
      </div>

      <button
        onClick={onCreate}
        disabled={count === 0}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        Create Mock
      </button>
    </div>
  );
}
