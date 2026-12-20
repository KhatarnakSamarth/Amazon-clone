import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const DealCountdown = () => {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 24 * 60 + 18);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 6 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <span className="inline-flex items-center gap-1 rounded bg-[#cc0c39] px-2 py-0.5 text-[11px] font-bold text-white">
      <Clock className="w-3 h-3" />
      Ends in {hours}:{minutes}:{seconds}
    </span>
  );
};

export default DealCountdown;
