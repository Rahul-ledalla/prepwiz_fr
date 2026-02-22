import { useState } from "react";

export default function useMockBuilder() {
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  const toggleQuestion = (question) => {
    const exists = selectedQuestions.find((q) => q._id === question._id);

    if (exists) {
      setSelectedQuestions(
        selectedQuestions.filter((q) => q._id !== question._id),
      );
    } else {
      setSelectedQuestions([...selectedQuestions, question]);
    }
  };

  const totalMarks = selectedQuestions.reduce((sum, q) => sum + q.marks, 0);

  return {
    selectedQuestions,
    toggleQuestion,
    totalMarks,
  };
}
