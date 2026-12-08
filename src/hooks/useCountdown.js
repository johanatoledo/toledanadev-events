
"use client";

import { useEffect, useState } from "react";

function calculateCountdown(targetTime) {
  const remaining = Math.max(0, targetTime - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isExpired: remaining <= 0,
  };
}

export default function useCountdown(targetDate) {
  const targetTime = Date.parse(targetDate);
  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    if (!Number.isFinite(targetTime)) return;

    let intervalId;

    function updateCountdown() {
      const countdown = calculateCountdown(targetTime);

      setSnapshot({
        targetTime,
        countdown,
      });

      if (countdown.isExpired && intervalId) {
        window.clearInterval(intervalId);
      }
    }

    updateCountdown();

    if (targetTime > Date.now()) {
      intervalId = window.setInterval(updateCountdown, 1000);
    }

    return () => {
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [targetTime]);

  return snapshot?.targetTime === targetTime
    ? snapshot.countdown
    : null;
}
