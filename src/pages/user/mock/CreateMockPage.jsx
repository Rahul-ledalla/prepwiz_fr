import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import { startSession } from "../../../api/sessions.api";
import useMockBuilder from "./hooks/useMockBuilder";
import QuestionSelectorTable from "./components/QuestionSelectorTable";
import MockBuilderSummary from "./components/MockBuilderSummary";

export default function CreateMockPage() {
  const navigate = useNavigate();

  const [exams, setExams] = useState([]);
  const [papers, setPapers] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [examId, setExamId] = useState("");
  const [paperId, setPaperId] = useState("");
  const [loading, setLoading] = useState(false);

  const { selectedQuestions, toggleQuestion, totalMarks } = useMockBuilder();

  // Fetch user accessible exams
  useEffect(() => {
    api
      .get("/user-exam-access/my-exams")
      .then((res) => setExams(res.data.exams || []))
      .catch(() => setExams([]));
  }, []);

  // Fetch papers
  useEffect(() => {
    if (!examId) return;

    api
      .get(`/papers?examId=${examId}`)
      .then((res) => setPapers(res.data.papers || []))
      .catch(() => setPapers([]));
  }, [examId]);

  // Fetch questions
  useEffect(() => {
    if (!paperId) return;

    api
      .get(`/questions?paper=${paperId}`)
      .then((res) => setQuestions(res.data.questions || []))
      .catch(() => setQuestions([]));
  }, [paperId]);

  const handleCreateMock = async () => {
    if (!examId || !paperId || selectedQuestions.length === 0) {
      alert("Select exam, paper and at least one question");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Create mock first
      const mockRes = await api.post("/mocks", {
        exam: examId,
        paper: paperId,
        questions: selectedQuestions.map((q) => ({
          question: q._id,
          marks: q.marks,
        })),
        isCustom: true,
      });

      const mockId = mockRes.data.mock._id;

      // 2️⃣ Start session
      const sessionRes = await startSession(mockId);

      const sessionId = sessionRes.data.session._id;

      // 3️⃣ Redirect to attempt page
      navigate(`/dashboard/mock/attempt/${sessionId}`);
    } catch {
      alert("Failed to create mock");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Create Custom Mock</h2>

      {/* Select Exam */}
      <select
        value={examId}
        onChange={(e) => setExamId(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">Select Exam</option>
        {exams
          .filter((e) => e?.exam?._id)
          .map((e) => (
            <option key={e.exam._id} value={e.exam._id}>
              {e.exam.name}
            </option>
          ))}
      </select>

      {/* Select Paper */}
      {papers.length > 0 && (
        <select
          value={paperId}
          onChange={(e) => setPaperId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Paper</option>
          {papers.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      )}

      {/* Questions */}
      {questions.length > 0 && (
        <QuestionSelectorTable
          questions={questions}
          toggleQuestion={toggleQuestion}
          selectedQuestions={selectedQuestions}
        />
      )}

      <MockBuilderSummary
        totalMarks={totalMarks}
        count={selectedQuestions.length}
        onCreate={handleCreateMock}
        loading={loading}
      />
    </div>
  );
}
