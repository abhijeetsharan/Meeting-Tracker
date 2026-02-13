"use client";

import { useEffect, useState } from "react";

// --- Icons ---
const IconPlus = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
);
const IconTrash = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
);
const IconCheck = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
);
const IconSparkles = () => (
  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 3.214L13 21l-2.286-6.857L5 12l5.714-3.214L13 3z" /></svg>
);
const IconDocument = () => (
  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const IconClock = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const IconUser = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [transcriptId, setTranscriptId] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch last 5 transcripts
  useEffect(() => {
    fetchHistory();
  }, []);

  const extract = async () => {
    if (!transcript.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        body: JSON.stringify({ transcript }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error);
        return;
      }

      setItems(Array.isArray(data.items) ? data.items : []);
      setTranscriptId(data.transcriptId);
      fetchHistory();
    } catch (e) {
      console.error(e);
      alert("Failed to extract items");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/history");
      const data = await res.json();
      setHistory(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Failed to fetch history", e);
    }
  };

  const toggleDone = async (item: any) => {
    const updated = await fetch("/api/items", {
      method: "PATCH",
      body: JSON.stringify({
        id: item.id,
        status: item.status === "open" ? "done" : "open",
      }),
    }).then((res) => res.json());

    setItems((prev) =>
      prev.map((i) => (i.id === updated.id ? updated : i))
    );
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    await fetch("/api/items", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const addItem = async () => {
    if (!transcriptId) return alert("Please extract or select a transcript first.");

    const newItem = await fetch("/api/items", {
      method: "POST",
      body: JSON.stringify({
        transcript_id: transcriptId,
        task: "New Task",
        owner: null,
        due_date: null,
        status: "open",
        tags: [],
      }),
    }).then((res) => res.json());

    setItems((prev) => [...prev, newItem]);
  };

  const handleHistoryClick = async (h: any) => {
    setTranscript(h.content);
    setTranscriptId(h.id);
    const res = await fetch(`/api/items?transcriptId=${h.id}`);
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  const handleNewSession = () => {
    setTranscript("");
    setTranscriptId(null);
    setItems([]);
    setFilter("all");
  };

  const filteredItems = Array.isArray(items)
    ? filter === "all"
      ? items
      : items.filter((i) => i.status === filter)
    : [];

  const completedCount = Array.isArray(items) ? items.filter(i => i.status === 'done').length : 0;
  const totalCount = Array.isArray(items) ? items.length : 0;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-bold flex items-center gap-2 text-indigo-600">
            <IconSparkles />
            ActionTracker
          </h1>
          <button 
            onClick={handleNewSession}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg transition-colors font-medium shadow-sm"
          >
            <IconPlus /> New Meeting
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Recent History</h3>
          <div className="space-y-1">
            {history.map((h: any) => (
              <button
                key={h.id}
                onClick={() => handleHistoryClick(h)}
                className={`w-full text-left p-3 rounded-lg text-sm transition-all duration-200 border ${
                  transcriptId === h.id 
                    ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                    : "hover:bg-gray-50 border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <IconDocument />
                  <span className="font-medium truncate">{h.content.slice(0, 20) || "Untitled"}...</span>
                </div>
                <div className="text-xs opacity-70 ml-6 truncate">
                  {h.content.slice(0, 40)}
                </div>
              </button>
            ))}
            {history.length === 0 && (
              <div className="text-center text-sm text-gray-400 py-8">
                No history yet.
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-100 text-xs text-gray-400 text-center">
          Meeting Action Tracker v1.0
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8 space-y-8">
          
          {/* HEADER SECTION */}
          <div className="flex flex-col md:flex-row gap-6">
            
            {/* INPUT AREA */}
            <div className="flex-1 space-y-4">
              <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
                <textarea
                  className="w-full p-4 rounded-lg outline-none min-h-[180px] text-gray-700 placeholder-gray-400 resize-none bg-transparent"
                  placeholder="Paste your meeting transcript here to extract action items..."
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                />
                <div className="bg-gray-50 px-4 py-2 rounded-b-lg flex justify-between items-center border-t border-gray-100">
                  <span className="text-xs text-gray-500">
                    {transcript.length} characters
                  </span>
                  <button
                    onClick={extract}
                    disabled={isLoading || !transcript.trim()}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-sm ${
                      isLoading || !transcript.trim()
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md"
                    }`}
                  >
                    {isLoading ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <IconSparkles /> Extract Action Items
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* STATS / INFO CARD */}
            <div className="w-full md:w-72 space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-4">Summary</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Completion</span>
                      <span className="font-medium text-indigo-600">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                     <div className="bg-green-50 p-2 rounded-lg border border-green-100">
                        <div className="text-xl font-bold text-green-700">{completedCount}</div>
                        <div className="text-xs text-green-600">Done</div>
                     </div>
                     <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
                        <div className="text-xl font-bold text-blue-700">{totalCount - completedCount}</div>
                        <div className="text-xs text-blue-600">Open</div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TASKS SECTION */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                Action Items
                <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{filteredItems.length}</span>
              </h2>
              
              <div className="flex gap-2">
                <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                  {["all", "open", "done"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-all ${
                        filter === f
                          ? "bg-indigo-50 text-indigo-700 shadow-sm"
                          : "text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={addItem}
                  className="flex items-center gap-2 bg-white border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 text-gray-600 px-4 py-1.5 rounded-lg shadow-sm transition-all text-sm font-medium"
                >
                  <IconPlus /> Add Task
                </button>
              </div>
            </div>

            {/* TASK LIST */}
            <div className="grid gap-3">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                  <div className="mx-auto w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                    <IconDocument />
                  </div>
                  <h3 className="text-gray-900 font-medium">No tasks found</h3>
                  <p className="text-gray-500 text-sm mt-1">Extract items from a transcript or add one manually.</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className={`group bg-white p-4 rounded-xl border transition-all duration-200 flex items-start gap-4 ${
                      item.status === "done" 
                        ? "border-gray-100 bg-gray-50/50" 
                        : "border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200"
                    }`}
                  >
                    <div className="pt-1">
                      <button
                        onClick={() => toggleDone(item)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          item.status === "done"
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-300 hover:border-indigo-500 text-transparent"
                        }`}
                      >
                        <IconCheck />
                      </button>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className={`text-base font-medium transition-all ${
                        item.status === "done" ? "text-gray-400 line-through" : "text-gray-900"
                      }`}>
                        {item.task}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                        {item.owner && (
                          <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-xs">
                            <IconUser /> {item.owner}
                          </div>
                        )}
                        {item.due_date && (
                          <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-xs">
                            <IconClock /> {item.due_date}
                          </div>
                        )}
                        {!item.owner && !item.due_date && (
                          <span className="text-xs text-gray-400 italic">No details</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete task"
                    >
                      <IconTrash />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
