import { useEffect, useState } from "react";

function getTime() {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function useClock() {
  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}
