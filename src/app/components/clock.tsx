"use client";

import { useEffect, useState } from "react";

export function KeralaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    function tick() {
      if (!document.hidden) setTime(clock.format(new Date()));
    }
    tick();
    const timer = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return <span className="clock">{time} IST</span>;
}
