import React, { useState } from "react";
import { useTitle } from "../hooks/useTitle";

export default function UseTitleDemo() {
  const [title, setTitle] = useState("Home");
  // Example usage: append a site suffix and restore previous title on unmount
  useTitle(title, { restoreOnUnmount: true, suffix: " • MySite" });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-semibold mb-3 text-gray-800">useTitle Hook Demo</h1>

        <label className="block text-sm text-gray-600 mb-2">Document title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
          placeholder="Type a title (e.g. Dashboard)"
        />

        <div className="mt-4 text-sm text-gray-700">
          <p>
            Current title will be: <span className="font-medium">"{title} • MySite"</span>
          </p>
          <p className="mt-2 text-gray-500">
            Tip: Open the browser tab title or switch tabs to confirm—title updates live.
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setTitle("Home")}
            className="px-4 py-2 rounded-md border bg-white hover:bg-gray-100"
          >
            Reset
          </button>
          <button
            onClick={() => setTitle("Dashboard")}
            className="px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700"
          >
            Set Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
