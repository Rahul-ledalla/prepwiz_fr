import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";

export default function MockListPage({ examId }) {
  const [mocks, setMocks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    const url =
      examId && examId !== "undefined" ? `/mocks?exam=${examId}` : "/mocks";

    api
      .get(url)
      .then((res) => {
        if (!cancelled) {
          setMocks(res.data.mocks || []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMocks([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [examId]);

  const startMock = async (mockId) => {
    const res = await api.post("/sessions/start", { mockId });
    navigate(`/dashboard/mock/attempt/${res.data.session._id}`);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Mocks</h2>

      <div className="grid gap-4">
        {mocks.map((mock) => (
          <div
            key={mock._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-medium">{mock.title}</h3>
              <p className="text-sm text-gray-500">
                {mock.questions.length} Questions • {mock.durationMinutes} min
              </p>
            </div>

            <button
              onClick={() => startMock(mock._id)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
