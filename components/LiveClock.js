"use client";

import { useEffect, useState } from "react";

function getDhakaTime() {
  const now = new Date();
  return {
    time: new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now),
    date: new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(now),
    iso: now.toISOString()
  };
}

export default function LiveClock() {
  const [clock, setClock] = useState(null);

  useEffect(() => {
    const update = () => setClock(getDhakaTime());
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="live-clock" aria-label="Current Bangladesh local time">
      <span className="live-clock-label">BANGLADESH TIME</span>
      <time className="live-clock-time" dateTime={clock?.iso}>
        {clock?.time ?? "--:--:--"}
      </time>
      <span className="live-clock-date">{clock?.date ?? "Rajshahi · Bangladesh"}</span>
    </div>
  );
}
