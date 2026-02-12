"use client";

import { useEffect, useState } from "react";

export default function Status() {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then(setStatus);
  }, []);

  if (!status) return <p>Checking...</p>;

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">System Status</h1>
      <p>Backend: {status.backend}</p>
      <p>Database: {status.database}</p>
      <p>LLM: {status.llm}</p>
    </div>
  );
}