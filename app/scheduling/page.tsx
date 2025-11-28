"use client";

import { useState } from "react";

interface Process {
  name: string;
  arrival: number;
  burst: number;
}

interface ResultProcess extends Process {
  remaining: number;
  completion?: number;
  waiting?: number;
  turnaround?: number;
}

export default function Scheduling() {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [name, setName] = useState("");
  const [arrival, setArrival] = useState("");
  const [burst, setBurst] = useState("");
  const [results, setResults] = useState<ResultProcess[]>([]);
  const [gantt, setGantt] = useState<{ name: string; start: number; end: number }[]>([]);

  const addProcess = () => {
    if (!name.trim() || arrival === "" || burst === "") {
      alert("Please fill in all fields!");
      return;
    }

    const arrivalNum = parseInt(arrival);
    const burstNum = parseInt(burst);

    if (arrivalNum < 0 || burstNum <= 0) {
      alert("Arrival must be ≥ 0 and Burst must be > 0");
      return;
    }

    setProcesses([
      ...processes,
      { name, arrival: arrivalNum, burst: burstNum },
    ]);
    setName("");
    setArrival("");
    setBurst("");
  };

  const resetAll = () => {
    setProcesses([]);
    setResults([]);
    setGantt([]);
    setName("");
    setArrival("");
    setBurst("");
  };

  const calculateSJFPreemptive = () => {
    if (processes.length === 0) {
      alert("Please add at least one process!");
      return;
    }

    const proc: ResultProcess[] = processes.map(p => ({
      ...p,
      remaining: p.burst,
    }));

    let time = 0;
    let completed = 0;
    const n = proc.length;
    const ganttChart: { name: string; start: number; end: number }[] = [];
    let lastProcess: string | null = null;

    while (completed < n) {
      const available = proc.filter(p => p.arrival <= time && p.remaining > 0);
      if (available.length === 0) {
        time++;
        continue;
      }

      const current = available.reduce((prev, curr) =>
        curr.remaining < prev.remaining ? curr : prev
      );

      // Gantt chart
      if (lastProcess !== current.name) {
        ganttChart.push({ name: current.name, start: time, end: time + 1 });
      } else {
        ganttChart[ganttChart.length - 1].end++;
      }

      current.remaining--;
      lastProcess = current.name;
      time++;

      if (current.remaining === 0) {
        completed++;
        current.completion = time;
        current.turnaround = current.completion - current.arrival;
        current.waiting = current.turnaround - current.burst;
      }
    }

    setResults(proc);
    setGantt(ganttChart);
  };

  return (
    <section className="w-full max-w-5xl mx-auto space-y-10 animate-fade-up">
      {/* TITLE */}
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Scheduling:{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Shortest Job First (Preemptive)
          </span>
        </h1>
        <p className="text-gray-600">
          Add processes and calculate their waiting and turnaround times using
          SJF preemptive scheduling.
        </p>
      </div>

      {/* INPUT FORM */}
      <div className="bg-white shadow-md border border-gray-200 rounded-2xl p-6 space-y-5 animate-zoom-in">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Process Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Arrival Time"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Burst Time"
            value={burst}
            onChange={(e) => setBurst(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button
            onClick={addProcess}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {/* PROCESS LIST */}
        {processes.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-3 py-2 border">Name</th>
                  <th className="px-3 py-2 border">Arrival</th>
                  <th className="px-3 py-2 border">Burst</th>
                </tr>
              </thead>
              <tbody>
                {processes.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-3 py-2 border">{p.name}</td>
                    <td className="px-3 py-2 border">{p.arrival}</td>
                    <td className="px-3 py-2 border">{p.burst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex gap-3 mt-3 flex-wrap">
          <button
            onClick={calculateSJFPreemptive}
            className="flex-1 bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Calculate SJF
          </button>
          <button
            onClick={resetAll}
            className="flex-1 bg-gray-400 text-white font-semibold py-3 rounded-lg shadow hover:bg-gray-500 transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* RESULTS */}
      {results.length > 0 && (
        <div className="space-y-5 animate-fade-up">
          <h2 className="text-2xl font-bold text-gray-900">Results</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-3 py-2 border">Process</th>
                  <th className="px-3 py-2 border">Arrival</th>
                  <th className="px-3 py-2 border">Burst</th>
                  <th className="px-3 py-2 border">Completion</th>
                  <th className="px-3 py-2 border">Turnaround</th>
                  <th className="px-3 py-2 border">Waiting</th>
                </tr>
              </thead>
              <tbody>
                {results.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-3 py-2 border">{p.name}</td>
                    <td className="px-3 py-2 border">{p.arrival}</td>
                    <td className="px-3 py-2 border">{p.burst}</td>
                    <td className="px-3 py-2 border">{p.completion}</td>
                    <td className="px-3 py-2 border">{p.turnaround}</td>
                    <td className="px-3 py-2 border">{p.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* GANTT CHART */}
          <div className="overflow-x-auto mt-5">
            <h3 className="text-xl font-semibold mb-2">Gantt Chart</h3>
            <div className="flex items-center space-x-1 h-16">
              {gantt.map((g, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center items-center bg-indigo-600 text-white rounded shadow-md"
                  style={{ width: `${(g.end - g.start) * 40}px` }}
                >
                  <span className="text-sm font-bold">{g.name}</span>
                  <span className="text-xs">{g.start}-{g.end}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
