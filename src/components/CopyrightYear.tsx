"use client";

import { useEffect, useState } from "react";

export function CopyrightYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    const sync = () => setYear(new Date().getFullYear());
    sync();
    const timer = window.setInterval(sync, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
