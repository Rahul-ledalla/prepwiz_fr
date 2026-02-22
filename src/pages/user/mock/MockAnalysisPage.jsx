import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../api/axios";
import AnalysisSummary from "./components/AnalysisSummary";
import QuestionAnalysisCard from "./components/QuestionAnalysisCard";

export default function MockAnalysisPage() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [answers, setAnswers] = useState([]);

  const fetchAnalysis = async () => {
    const res = await api.get(`/sessions/${sessionId}`);
    setSession(res.data.session);

    const answersRes = await api.get(`/answers/by-session/${sessionId}`);
    setAnswers(answersRes.data.answers);
  };

  useEffect(() => {
    fetchAnalysis();
  }, [sessionId]);

  if (!session) return <div>Loading analysis...</div>;

  return (
    <div className="p-6">
      <AnalysisSummary session={session} />

      <div className="mt-8 space-y-6">
        {answers.map((answer, index) => (
          <QuestionAnalysisCard
            key={answer._id}
            index={index + 1}
            answer={answer}
          />
        ))}
      </div>
    </div>
  );
}
