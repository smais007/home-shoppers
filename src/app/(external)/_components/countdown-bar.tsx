"use client";

import { useEffect, useState } from "react";

export function CountdownBar() {
  // 🎯 Set your target date/time here
  const targetDate = new Date("2025-10-20T23:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      setTimeLeft({
        days: days.toString().padStart(2, "0"),
        hours: hours.toString().padStart(2, "0"),
        minutes: minutes.toString().padStart(2, "0"),
        seconds: seconds.toString().padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const isExpired =
    timeLeft.days === "00" && timeLeft.hours === "00" && timeLeft.minutes === "00" && timeLeft.seconds === "00";

  return (
    <div className="sticky top-[32px] z-40 flex w-full items-center justify-center bg-gradient-to-r from-green-600 to-emerald-500 py-2 text-sm font-semibold text-white">
      {!isExpired ? (
        <div className="flex items-center gap-2">
          <span>⏰ Sale ends in:</span>
          <span className="tabular-nums">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </span>
        </div>
      ) : (
        <span>🚨 The sale has ended!</span>
      )}
    </div>
  );
}
