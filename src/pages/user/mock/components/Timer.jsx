import { useEffect, useState } from "react";
import api from "../../../../api/axios";

export default function Timer({ endsAt, sessionId }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(endsAt).getTime() - new Date().getTime();

      if (diff <= 0) {
        clearInterval(interval);
        api.post(`/sessions/${sessionId}/submit`);
        window.location.reload();
      }

      setTimeLeft(Math.floor(diff / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="text-red-600 font-semibold">
      Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </div>
  );
}
