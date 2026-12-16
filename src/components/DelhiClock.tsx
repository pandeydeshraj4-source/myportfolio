import { useEffect, useState } from "react";

import { site } from "@/lib/content";

// Live clock in Delhi time, updated every second. Rendered after mount so server and browser agree.
export function DelhiClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`text-small tabular-nums whitespace-nowrap ${className ?? ""}`}>
      <span className="sr-only">Local time in {site.city}: </span>
      <span data-testid="delhi-clock">{time ?? "--:--"}</span> · {site.city}
    </span>
  );
}
