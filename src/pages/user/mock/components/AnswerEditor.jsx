import { useEffect, useState } from "react";
import api from "../../../../api/axios";

export default function AnswerEditor({ sessionId, questionId }) {
  const [text, setText] = useState("");
  const [timeSpent, setTimeSpent] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch draft
  useEffect(() => {
    const fetchDraft = async () => {
      try {
        const res = await api.get(
          `/answers/draft?sessionId=${sessionId}&questionId=${questionId}`,
        );

        if (res.data.answer) {
          setText(res.data.answer.answerText);
          setTimeSpent(res.data.answer.timeSpentSeconds);
        }
      } catch (err) {
        // ignore if not found
      } finally {
        setLoading(false);
      }
    };

    fetchDraft();
  }, [sessionId, questionId]);

  // Track time
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto save
  useEffect(() => {
    const autosave = setTimeout(() => {
      api.post("/answers/save-draft", {
        sessionId,
        questionId,
        answerText: text,
        timeSpentSeconds: timeSpent,
      });
    }, 3000);

    return () => clearTimeout(autosave);
  }, [text]);

  if (loading) return <div>Loading answer...</div>;

  return (
    <>
      <div className="text-sm text-gray-500">
        Word Count: {text.trim().split(/\s+/).filter(Boolean).length}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-80 border p-3 mt-2"
        placeholder="Write your answer..."
      />
    </>
  );
}
