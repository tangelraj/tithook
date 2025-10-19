import React from "react";
import UseTitleDemo from "./components/UseTitleDemo";

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-purple-600 text-white py-4 shadow">
        <div className="container mx-auto px-4">
          <h1 className="text-xl font-semibold">useTitle Hook — Demo</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        <UseTitleDemo />
      </main>

      <footer className="text-center py-4 text-gray-600 bg-gray-50 border-t">
        <small>React + Tailwind CSS 3.4.17 example</small>
      </footer>
    </div>
  );
}
