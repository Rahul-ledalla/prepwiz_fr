import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getUserExamAccess,
  grantExamAccess,
  revokeExamAccess,
} from "../../../../api/userExamAccess.api";
import { getExams } from "../../../../api/exams.api";
import Spinner from "../../../../components/common/Spinner";
import Modal from "../../../../components/common/Modal";
import { useError } from "../../../../context/ErrorContext";

export default function AssignExamModal({ open, onClose, user }) {
  const { showError } = useError();

  const [allExams, setAllExams] = useState([]);
  const [userAccess, setUserAccess] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingExamId, setUpdatingExamId] = useState(null);

  const fetchData = useCallback(async (userId) => {
    try {
      setLoading(true);

      const examsRes = await getExams({
        page: 1,
        limit: 1000,
      });

      const accessRes = await getUserExamAccess(userId);

      setAllExams(examsRes.data.exams || []);
      setUserAccess(accessRes.data.exams || []);
    } catch {
      showError("Failed to load exam access");
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    if (!open || !user) {
      setAllExams([]);
      setUserAccess([]);
      setUpdatingExamId(null);
      return;
    }

    fetchData(user._id);
  }, [open, user, fetchData]);

  const assignedExamIds = useMemo(
    () =>
      new Set(
        userAccess
          .map((access) => access.exam?._id || access.examId || access._id)
          .filter(Boolean)
      ),
    [userAccess]
  );

  const hasAccess = (examId) => assignedExamIds.has(examId);

  const handleToggle = async (exam) => {
    if (!user || updatingExamId) return;

    try {
      setUpdatingExamId(exam._id);

      if (hasAccess(exam._id)) {
        await revokeExamAccess(user._id, exam._id);
        setUserAccess((prev) =>
          prev.filter(
            (access) =>
              (access.exam?._id || access.examId || access._id) !== exam._id
          )
        );
      } else {
        await grantExamAccess(user._id, exam._id);
        setUserAccess((prev) => [...prev, { exam }]);
      }
    } catch {
      showError("Failed to update access");
      fetchData(user._id);
    } finally {
      setUpdatingExamId(null);
    }
  };

  return (
    <Modal isOpen={open} onClose={onClose} title={`Assign Exams - ${user?.name}`}>
      <div className="max-h-[65vh] overflow-y-auto pr-1">
        {loading ? (
          <Spinner />
        ) : (
          <div className="space-y-3">
            {allExams.map((exam) => (
              <label
                key={exam._id}
                className="flex items-center justify-between gap-3 p-2 border rounded-md"
              >
                <span className="text-sm text-gray-800">{exam.name}</span>
                <input
                  type="checkbox"
                  checked={hasAccess(exam._id)}
                  onChange={() => handleToggle(exam)}
                  disabled={updatingExamId === exam._id}
                />
              </label>
            ))}

            {allExams.length === 0 && (
              <div className="text-gray-500 text-sm">No exams available.</div>
            )}
          </div>
        )}
      </div>
      <div className="flex justify-end mt-4">
        <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">
          Close
        </button>
      </div>
    </Modal>
  );
}
