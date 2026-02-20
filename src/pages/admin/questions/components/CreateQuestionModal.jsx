import { useEffect, useState } from "react";
import { getExams } from "../../../../api/exams.api";
import { getPapers } from "../../../../api/papers.api";
import { getSections } from "../../../../api/sections.api";

const initialForm = {
  exam: "",
  paper: "",
  section: "",
  questionText: "",
  marks: 10,
  wordLimit: 250,
  creditsRequired: 15,
  tags: [],
};

export default function CreateQuestionModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initialForm);

  const [exams, setExams] = useState([]);
  const [papers, setPapers] = useState([]);
  const [sections, setSections] = useState([]);

  useEffect(() => {
    if (open) loadExams();
  }, [open]);

  useEffect(() => {
    if (!open) {
      setForm(initialForm);
      setPapers([]);
      setSections([]);
    }
  }, [open]);

  const loadExams = async () => {
    const res = await getExams();
    setExams(res.data.exams);
  };

  const loadPapers = async (examId) => {
    if (!examId) {
      setPapers([]);
      return;
    }
    const res = await getPapers(examId);
    setPapers(res.data.papers);
  };

  const loadSections = async (paperId) => {
    if (!paperId) {
      setSections([]);
      return;
    }
    const res = await getSections(paperId);
    setSections(res.data.sections);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onCreate({
      ...form,
      section: form.section || null,
    });
    handleClose();
  };

  const handleClose = () => {
    setForm(initialForm);
    setPapers([]);
    setSections([]);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="mb-5 pb-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Create Question</h3>
          <p className="text-sm text-gray-500 mt-1">
            Add a new question with exam, paper, and scoring metadata.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Exam</span>
            <select
              value={form.exam}
              onChange={(e) => {
                setForm({
                  ...form,
                  exam: e.target.value,
                  paper: "",
                  section: "",
                });
                setSections([]);
                loadPapers(e.target.value);
              }}
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Exam</option>
              {exams.map((exam) => (
                <option key={exam._id} value={exam._id}>
                  {exam.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Paper</span>
            <select
              value={form.paper}
              onChange={(e) => {
                setForm({ ...form, paper: e.target.value, section: "" });
                loadSections(e.target.value);
              }}
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Paper</option>
              {papers.map((paper) => (
                <option key={paper._id} value={paper._id}>
                  {paper.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              Section (Optional)
            </span>
            <select
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Section (Optional)</option>
              {sections.map((sec) => (
                <option key={sec._id} value={sec._id}>
                  {sec.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Question Text</span>
            <textarea
              rows="5"
              placeholder="Write question content..."
              value={form.questionText}
              onChange={(e) =>
                setForm({ ...form, questionText: e.target.value })
              }
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <div className="grid grid-cols-3 gap-3">
            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Marks
              <input
                type="number"
                value={form.marks}
                onChange={(e) => setForm({ ...form, marks: e.target.value })}
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Word Limit
              <input
                type="number"
                value={form.wordLimit}
                onChange={(e) =>
                  setForm({ ...form, wordLimit: e.target.value })
                }
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Credits Required
              <input
                type="number"
                value={form.creditsRequired}
                onChange={(e) =>
                  setForm({ ...form, creditsRequired: e.target.value })
                }
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              Tags (comma separated)
            </span>
            <input
              type="text"
              placeholder="e.g. essay, economy, gs3"
              onChange={(e) =>
                setForm({
                  ...form,
                  tags: e.target.value.split(",").map((t) => t.trim()),
                })
              }
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
