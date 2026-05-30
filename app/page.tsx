"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const askAI = async () => {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setReply(data.reply);
    } catch (error) {
      setReply("Something went wrong.");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold mb-2">
        DanishWorks AI 🚀
      </h1>

      <p className="text-gray-400 mb-6">
        Your AI Career Copilot
      </p>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask anything..."
        className="w-full max-w-xl h-32 p-4 rounded-lg bg-gray-900 border border-gray-700"
      />

      <button
        onClick={askAI}
        className="mt-4 px-6 py-3 bg-blue-600 rounded-lg"
      >
        Ask AI
      </button>

      {reply && (
        <div className="mt-6 max-w-xl w-full p-4 border border-gray-700 rounded-lg">
          <strong>AI Response:</strong>
          <p className="mt-2">{reply}</p>
        </div>
      )}
    </main>
  );
}