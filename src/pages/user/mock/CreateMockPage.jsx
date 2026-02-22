import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import useMockBuilder from "./hooks/useMockBuilder";
import QuestionSelectorTable from "./components/QuestionSelectorTable";
import MockBuilderSummary from "./components/MockBuilderSummary";
import ConfirmStartMockModal from "./components/ConfirmStartMockModal";
import CreateMockConfigModal from "./components/CreateMockConfigModal";

export default function CreateMockPage() {
  const navigate = useNavigate();

  const [exams, setExams] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [examId, setExamId] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [mockConfig, setMockConfig] = useState({
    title: "Custom Mock",
    description: "",
    durationMinutes: 60,
  });

  const [createdMock, setCreatedMock] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const { selectedQuestions, toggleQuestion, totalMarks } = useMockBuilder();

  const getEntityId = (value) => {
    if (!value) return null;
    if (typeof value === "string") return value;
    return value._id || null;
  };

  // Fetch user accessible exams
  useEffect(() => {
    api
      .get("/user-exam-access/my-exams")
      .then((res) => setExams(res.data.exams || []))
      .catch(() => setExams([]));
  }, []);

  // Fetch papers (disabled for now)
  // useEffect(() => {
  //   if (!examId) return;
  //
  //   api
  //     .get(`/papers?examId=${examId}`)
  //     .then((res) => setPapers(res.data.papers || []))
  //     .catch(() => setPapers([]));
  // }, [examId]);

  // Fetch questions directly by exam
  useEffect(() => {
    if (!examId) {
      setQuestions([]);
      return;
    }

    api
      .get(`/questions?exam=${examId}&limit=200`)
      .then((res) => setQuestions(res.data.questions || []))
      .catch(() => setQuestions([]));
  }, [examId]);

  const handleCreateMock = async () => {
    if (!selectedQuestions.length) {
      alert("Select at least one question");
      return;
    }

    const examIds = [
      ...new Set(selectedQuestions.map((q) => getEntityId(q.exam)).filter(Boolean)),
    ];

    if (examIds.length !== 1) {
      alert("All selected questions must belong to same exam.");
      return;
    }

    const questionIds = selectedQuestions
      .map((q) => getEntityId(q))
      .filter(Boolean);

    if (!questionIds.length) {
      alert("Please select valid questions.");
      return;
    }

    const selectedExam = exams.find((item) => item?.exam?._id === examIds[0]);
    const defaultDuration = Number(selectedExam?.exam?.defaultMockDurationMinutes);
    const examName = selectedExam?.exam?.name || "Custom";

    setMockConfig({
      title: `${examName} Mock`,
      description: "",
      durationMinutes:
        Number.isFinite(defaultDuration) && defaultDuration > 0
          ? defaultDuration
          : 60,
    });
    setShowConfigModal(true);
  };

  const handleConfirmCreateMock = async (config) => {
    const examIds = [
      ...new Set(selectedQuestions.map((q) => getEntityId(q.exam)).filter(Boolean)),
    ];

    if (examIds.length !== 1) {
      alert("All selected questions must belong to same exam.");
      return;
    }

    const questionIds = selectedQuestions
      .map((q) => getEntityId(q))
      .filter(Boolean);

    if (!questionIds.length) {
      alert("Please select valid questions.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/mocks", {
        exam: examIds[0],
        questions: questionIds,
        title: config.title,
        description: config.description,
        durationMinutes: config.durationMinutes,
      });

      setCreatedMock(res.data.mock);
      setShowConfigModal(false);
      setShowConfirm(true);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create mock");
    } finally {
      setLoading(false);
    }
  };

  const handleStartNow = async () => {
    const res = await api.post("/sessions/start", {
      mockId: createdMock._id,
    });

    navigate(`/dashboard/mock/attempt/${res.data.session._id}`);
  };

  const handleLater = () => {
    navigate("/dashboard/mock/list");
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Create Custom Mock</h2>

      {/* Select Exam */}
      <select
        value={examId}
        onChange={(e) => {
          setExamId(e.target.value);
        }}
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
      <CreateMockConfigModal
        open={showConfigModal}
        onClose={() => setShowConfigModal(false)}
        onConfirm={handleConfirmCreateMock}
        defaultTitle={mockConfig.title}
        defaultDescription={mockConfig.description}
        defaultDuration={mockConfig.durationMinutes}
        loading={loading}
      />
      <ConfirmStartMockModal
        open={showConfirm}
        onStart={handleStartNow}
        onLater={handleLater}
      />
    </div>
  );
}
