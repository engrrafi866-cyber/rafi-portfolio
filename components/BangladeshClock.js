"use client";

import { useEffect, useState } from "react";

function formatCompactBangladeshDateTime(date) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).format(date).replace(", ", " · ");
  } catch {
    const dhakaTime = new Date(date.getTime() + 6 * 60 * 60 * 1000);
    const hours = dhakaTime.getUTCHours();
    const hour = hours % 12 || 12;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const pad = (value) => String(value).padStart(2, "0");
    return `${pad(dhakaTime.getUTCDate())} ${months[dhakaTime.getUTCMonth()]} · ${pad(hour)}:${pad(dhakaTime.getUTCMinutes())} ${hours >= 12 ? "pm" : "am"}`;
  }
}

function formatBangladeshDateTime(date) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(date);
  } catch {
    const dhakaTime = new Date(date.getTime() + 6 * 60 * 60 * 1000);
    const hours = dhakaTime.getUTCHours();
    const hour = hours % 12 || 12;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const pad = (value) => String(value).padStart(2, "0");
    return `${pad(dhakaTime.getUTCDate())} ${months[dhakaTime.getUTCMonth()]} ${dhakaTime.getUTCFullYear()}, ${pad(hour)}:${pad(dhakaTime.getUTCMinutes())}:${pad(dhakaTime.getUTCSeconds())} ${hours >= 12 ? "PM" : "AM"}`;
  }
}

export default function BangladeshClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const updateClock = () => setNow(new Date());
    updateClock();
    const intervalId = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <time
      dateTime={now ? now.toISOString() : undefined}
      aria-label="Current date and time in Bangladesh"
    >
      {now ? (
        <>
          <span className="clock-full">{formatBangladeshDateTime(now)}</span>
          <span className="clock-compact">{formatCompactBangladeshDateTime(now)}</span>
        </>
      ) : "Loading…"}
    </time>
  );
}
