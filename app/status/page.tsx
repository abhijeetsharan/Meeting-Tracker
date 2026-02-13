"use client";

import { useEffect, useState } from "react";

// --- Icons ---
const IconServer = () => (
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 01-2 2v4a2 2 0 012 2h14a2 2 0 012-2v-4a2 2 0 01-2-2m-2-4h.01M17 16h.01" /></svg>
);
const IconDatabase = () => (
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
);
const IconChip = () => (
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
);
const IconCheckCircle = () => (
  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const IconXCircle = () => (
  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const IconActivity = () => (
  <svg className="w-6 h-6 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);

export default function StatusPage() {
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then((data) => {
        setStatus(data);
        setLoading(false);
      })
      .catch(() => {
        setStatus({ backend: "error", database: "error", llm: "error" });
        setLoading(false);
      });
  }, []);

  const StatusCard = ({ label, value, icon }: any) => {
    const isOk = value === "ok";
    return (
      <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex items-center text-gray-700 font-medium">
          <span className="text-gray-400">{icon}</span>
          {label}
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
          isOk ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
        }`}>
          {isOk ? <IconCheckCircle /> : <IconXCircle />}
          {isOk ? "Operational" : "Error"}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans text-gray-800">
      <div className="w-full max-w-md space-y-6">
        
        <div className="text-center space-y-2 mb-8">
           <h1 className="text-2xl font-bold flex items-center justify-center text-gray-900">
             <IconActivity /> System Status
           </h1>
           <p className="text-gray-500 text-sm">Real-time health check of all services</p>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-200 rounded-xl w-full"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <StatusCard 
              label="Backend API" 
              value={status?.backend} 
              icon={<IconServer />} 
            />
            <StatusCard 
              label="Database" 
              value={status?.database} 
              icon={<IconDatabase />} 
            />
            <StatusCard 
              label="LLM Service" 
              value={status?.llm} 
              icon={<IconChip />} 
            />
          </div>
        )}

        {!loading && (
          <div className="text-center pt-8">
            <a href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline transition-colors">
              &larr; Back to Dashboard
            </a>
          </div>
        )}

        <div className="text-center text-xs text-gray-400 mt-8">
           Last checked: {new Date().toLocaleTimeString()}
        </div>

      </div>
    </div>
  );
}
