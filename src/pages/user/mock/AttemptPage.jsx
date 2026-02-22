import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import QuestionPalette from "./components/QuestionPalette";
import Timer from "./components/Timer";

export default function AttemptPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]); // normalized
  const [answersMap, setAnswersMap] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerText, setAnswerText] = useState("");
  const [lastSavedText, setLastSavedText] = useState("");
  const [loading, setLoading] = useState(true);
  const isSessionSubmitted = Boolean(session?.isSubmitted);

  const redirectToAnalysis = useCallback(() => {
    navigate(`/dashboard/mock/analysis/${sessionId}`, { replace: true });
  }, [navigate, sessionId]);

  // =========================
  // Fetch Session
  // =========================
  const fetchSession = async () => {
    const res = await api.get(`/sessions/${sessionId}`);
    const fetchedSession = res.data.session;

    if (fetchedSession.isSubmitted) {
      setSession(fetchedSession);
      redirectToAnalysis();
      return false;
    }

    setSession(fetchedSession);
    const rawSession = fetchedSession;

    // 🔥 normalize questions
    const normalizedQuestions = rawSession.questions.map((q) => ({
      ...q.question,
      marks: q.marks,
    }));

    setQuestions(normalizedQuestions);
    return true;
  };

  const checkSessionStatus = useCallback(async () => {
    const res = await api.get(`/sessions/${sessionId}`);
    const latestSession = res.data.session;

    if (latestSession.isSubmitted) {
      setSession(latestSession);
      redirectToAnalysis();
      return true;
    }

    setSession((prev) => (prev ? { ...prev, ...latestSession } : latestSession));
    return false;
  }, [redirectToAnalysis, sessionId]);

  const fetchAnswers = async () => {
    const res = await api.get(`/answers/by-session/${sessionId}`);

    const map = {};
    res.data.answers.forEach((a) => {
      map[a.question._id] = a;
    });

    setAnswersMap(map);
  };

  useEffect(() => {
    const init = async () => {
      const shouldContinue = await fetchSession();
      if (!shouldContinue) {
        return;
      }
      await fetchAnswers();
      setLoading(false);
    };

    init();
  }, [sessionId]);

  useEffect(() => {
    if (!session?._id || session.isSubmitted) return;

    const interval = setInterval(() => {
      checkSessionStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, [checkSessionStatus, session?._id, session?.isSubmitted]);

  // =========================
  // Update Text When Question Changes
  // =========================
  useEffect(() => {
    if (!questions.length) return;

    const currentQuestion = questions[currentIndex];
    const existingAnswer = answersMap[currentQuestion?._id];

    const text = existingAnswer?.answerText || "";
    const syncId = setTimeout(() => {
      setAnswerText(text);
      setLastSavedText(text);
    }, 0);

    return () => clearTimeout(syncId);
  }, [currentIndex, answersMap, questions]);

  // =========================
  // Save Draft
  // =========================
  const saveDraft = async (markedForReview = false) => {
    if (isSessionSubmitted) {
      redirectToAnalysis();
      return false;
    }

    const question = questions[currentIndex];
    if (!question) return false;

    try {
      await api.post("/answers/save-draft", {
        sessionId,
        questionId: question._id,
        answerText,
        markedForReview,
      });

      setLastSavedText(answerText);
      await fetchAnswers();
      return true;
    } catch (error) {
      const errMessage = String(
        error?.response?.data?.message || error?.message || "",
      ).toLowerCase();

      if (errMessage.includes("submitted")) {
        await checkSessionStatus();
        redirectToAnalysis();
        return false;
      }

      return false;
    }
  };

  // =========================
  // Auto Save Every 10s
  // =========================
  useEffect(() => {
    if (!questions.length || isSessionSubmitted) return;

    const interval = setInterval(() => {
      if (answerText !== lastSavedText) {
        saveDraft(
          answersMap[questions[currentIndex]?._id]?.markedForReview || false,
        );
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [
    answerText,
    lastSavedText,
    currentIndex,
    questions,
    answersMap,
    isSessionSubmitted,
  ]);

  // =========================
  // Prevent Reload
  // =========================
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  // =========================
  // Submit
  // =========================
  const handleSubmit = async () => {
    if (isSessionSubmitted) {
      redirectToAnalysis();
      return;
    }

    if (!window.confirm("Are you sure you want to submit?")) return;

    if (answerText !== lastSavedText) {
      const isSaved = await saveDraft();
      if (!isSaved) return;
    }

    try {
      await api.post(`/sessions/${sessionId}/submit`);
      redirectToAnalysis();
    } catch (error) {
      const errMessage = String(
        error?.response?.data?.message || error?.message || "",
      ).toLowerCase();

      if (errMessage.includes("submitted")) {
        redirectToAnalysis();
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  const currentQuestion = questions[currentIndex];

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-6">Mock Attempt</h2>
      {session?._id ? (
        <p className="text-sm text-gray-500 mb-4">Session: {session._id}</p>
      ) : null}
      {session?.endsAt ? (
        <div className="mb-4">
          <Timer
            endsAt={session.endsAt}
            sessionId={sessionId}
            onSubmitted={redirectToAnalysis}
          />
        </div>
      ) : null}

      <div className="grid md:grid-cols-4 gap-6">
        {/* LEFT */}
        <div className="md:col-span-3 bg-white p-6 rounded shadow">
          <h3 className="font-semibold mb-3">Question {currentIndex + 1}</h3>

          <p className="mb-4 text-gray-700">{currentQuestion?.questionText}</p>

          <textarea
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            disabled={isSessionSubmitted}
            className="w-full border rounded p-3 h-40"
            placeholder="Write your answer..."
          />

          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={() => saveDraft()}
              disabled={isSessionSubmitted}
              className="bg-gray-500 text-white px-3 py-1 rounded"
            >
              Save Draft
            </button>

            <button
              onClick={() =>
                saveDraft(!answersMap[currentQuestion._id]?.markedForReview)
              }
              disabled={isSessionSubmitted}
              className="bg-purple-600 text-white px-3 py-1 rounded"
            >
              Mark for Review
            </button>
          </div>

          <div className="flex justify-between mt-6">
            <button
              disabled={isSessionSubmitted || currentIndex === 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Previous
            </button>

            <button
              disabled={
                isSessionSubmitted || currentIndex === questions.length - 1
              }
              onClick={() => setCurrentIndex(currentIndex + 1)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Next
            </button>
          </div>

          <div className="mt-8 text-right">
            <button
              onClick={handleSubmit}
              disabled={isSessionSubmitted}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              Submit Mock
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <QuestionPalette
            questions={questions}
            answersMap={answersMap}
            currentIndex={currentIndex}
            setCurrentIndex={
              isSessionSubmitted ? () => undefined : setCurrentIndex
            }
          />
        </div>
      </div>
    </div>
  );
}
