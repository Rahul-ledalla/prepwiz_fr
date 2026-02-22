import { useEffect, useState } from "react";
import api from "../../../api/axios";
import HistoryTable from "./components/HistoryTable";

export default function MockHistoryPage() {
  const [sessions, setSessions] = useState([]);

  const fetchHistory = async () => {
    const res = await api.get("/sessions/history");
    setSessions(res.data.sessions);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Mock Attempt History</h2>

      <HistoryTable sessions={sessions} />
    </div>
  );
}
