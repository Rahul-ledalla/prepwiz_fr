import { useEffect, useState } from "react";
import api from "../../../../api/axios";

export default function Timer({ endsAt, sessionId, onSubmitted }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!endsAt || !sessionId) return;

    let hasHandledExpiry = false;
    let interval = null;

    const handleExpiredSession = async () => {
      if (hasHandledExpiry) return;
      hasHandledExpiry = true;

      try {
        await api.post(`/sessions/${sessionId}/submit`);
      } catch (error) {
        // Session may already be submitted from another tab/request.
      }

      if (typeof onSubmitted === "function") {
        onSubmitted();
        return;
      }

      window.location.reload();
    };

    const updateCountdown = () => {
      const diff = new Date(endsAt).getTime() - new Date().getTime();

      if (diff <= 0) {
        setTimeLeft(0);
        if (interval) clearInterval(interval);
        void handleExpiredSession();
        return;
      }

      setTimeLeft(Math.floor(diff / 1000));
    };

    updateCountdown();
    interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [endsAt, onSubmitted, sessionId]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="text-red-600 font-semibold">
      Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </div>
  );
}
