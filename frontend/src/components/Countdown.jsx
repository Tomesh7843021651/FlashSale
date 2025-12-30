import { useEffect, useState } from "react";

export default function Countdown({ endTime }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(endTime) - new Date();
      if (diff <= 0) {
        setTimeLeft("Sale ended");
        clearInterval(interval);
        return;
      }

      const mins = Math.floor(diff / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${mins}m ${secs}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  return <div className="text-sm text-red-600">{timeLeft}</div>;
}
