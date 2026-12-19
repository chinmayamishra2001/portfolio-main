"use client";

import { useEffect, useState } from "react";

/** Live local time in India, e.g. "14:32 IST". Renders a placeholder until mounted (no hydration mismatch). */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className} suppressHydrationWarning>
      {time} IST
    </span>
  );
}
