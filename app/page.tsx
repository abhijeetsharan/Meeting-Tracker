"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [transcriptId, setTranscriptId] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [history, setHistory] = useState<any[]>([]);

  // Fetch last 5 transcripts
  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then(setHistory);
  }, []);

  const extract = async () => {
    const res = await fetch("/api/extract", {
      method: "POST",
      body: JSON.stringify({ transcript }),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.error);

    setItems(Array.isArray(data.items) ? data.items : []);
    setTranscriptId(data.transcriptId);

    fetchHistory();
  };

  const fetchHistory = async () => {
    const res = await fetch("/api/history");
    const data = await res.json();
    setHistory(data);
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
    await fetch("/api/items", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const addItem = async () => {
    if (!transcriptId) return;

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

  const filteredItems =
    Array.isArray(items)
      ? filter === "all"
        ? items
        : items.filter((i) => i.status === filter)
      : [];

  return (
    <main className="p-8 max-w-5xl mx-auto flex gap-6">

      {/* LEFT PANEL */}
      <div className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold">Meeting Action Tracker</h1>

        <textarea
          className="w-full border p-3 rounded"
          rows={5}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste transcript..."
        />

        <button
          onClick={extract}
          className="bg-black text-white px-4 py-2 rounded cursor-pointer"
        >
          Extract Action Items
        </button>

        <div className="flex gap-3 mt-4">
          {["all", "open", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 border rounded ${
                filter === f ? "bg-black text-white" : ""
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={addItem}
          className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
        >
          + Add Task
        </button>

        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <div>
              <input
                type="checkbox"
                checked={item.status === "done"}
                onChange={() => toggleDone(item)}
              />
              <span
                className={`ml-2 ${
                  item.status === "done" ? "line-through" : ""
                }`}
              >
                {item.task}
              </span>
              <div className="text-sm text-gray-500">
                Owner: {item.owner || "—"} | Due: {item.due_date || "—"}
              </div>
            </div>

            <button
              onClick={() => deleteItem(item.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* RIGHT PANEL – HISTORY */}
      <div className="w-72 border-l pl-4">
        <h2 className="font-semibold mb-2">Recent Transcripts</h2>

        {history.map((h: any) => (
          <div
            key={h.id}
            className="text-sm border-b py-2 cursor-pointer"
            onClick={async () => {
              setTranscript(h.content);
              setTranscriptId(h.id);
              const res = await fetch(
                `/api/items?transcriptId=${h.id}`
              );
              const data = await res.json();
              setItems(Array.isArray(data) ? data : []);
            }}
          >
            {h.content.slice(0, 60)}...
          </div>
        ))}
      </div>
    </main>
  );
}
