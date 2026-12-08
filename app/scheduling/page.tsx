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

    const proc: ResultProcess[] = processes.map((process) => ({
      ...process,
      remaining: process.burst,
    }));

    let time = 0;
    let completed = 0;
    const n = proc.length;
    const ganttChart: { name: string; start: number; end: number }[] = [];
    let lastProcess: string | null = null;

    while (completed < n) {
      const available = proc.filter((process) => process.arrival <= time && process.remaining > 0);
      if (available.length === 0) {
        time++;
        continue;
      }

      const current = available.reduce((previous, next) =>
        next.remaining < previous.remaining ? next : previous
      );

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
    <section className="scheduling-page page-enter">
      <div className="scheduling-intro">
        <div>
          <span className="eyebrow">Operating systems · Interactive tool</span>
          <h1 className="page-title">CPU scheduling.</h1>
          <p className="page-intro">
            Add processes to calculate waiting and turnaround times using
            preemptive Shortest Job First scheduling.
          </p>
        </div>
        <span className="section-index">SJF / PREEMPTIVE</span>
      </div>

      <section className="scheduler-panel" aria-label="Scheduling calculator">
        <div className="scheduler-form">
          <label className="field-label field-process">
            Process name
            <input
              type="text"
              placeholder="e.g. P1"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="field-label">
            Arrival time
            <input
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={arrival}
              onChange={(event) => setArrival(event.target.value)}
            />
          </label>
          <label className="field-label">
            Burst time
            <input
              type="number"
              min="1"
              step="1"
              placeholder="1"
              value={burst}
              onChange={(event) => setBurst(event.target.value)}
            />
          </label>
          <button className="button" type="button" onClick={addProcess}>
            Add process <span className="button-arrow" aria-hidden="true">+</span>
          </button>
        </div>

        {processes.length > 0 && (
          <div className="process-list-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Process</th>
                  <th scope="col">Arrival</th>
                  <th scope="col">Burst</th>
                </tr>
              </thead>
              <tbody>
                {processes.map((process, index) => (
                  <tr key={`${process.name}-${index}`}>
                    <td>{process.name}</td>
                    <td>{process.arrival}</td>
                    <td>{process.burst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="scheduler-actions">
          <button className="button" type="button" onClick={calculateSJFPreemptive}>
            Calculate schedule <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
          <button className="button button-secondary" type="button" onClick={resetAll}>
            Reset
          </button>
        </div>
      </section>

      {results.length > 0 && (
        <section className="scheduler-results" aria-labelledby="results-title">
          <h2 id="results-title">Results</h2>
          <div className="results-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Process</th>
                  <th scope="col">Arrival</th>
                  <th scope="col">Burst</th>
                  <th scope="col">Completion</th>
                  <th scope="col">Turnaround</th>
                  <th scope="col">Waiting</th>
                </tr>
              </thead>
              <tbody>
                {results.map((process, index) => (
                  <tr key={`${process.name}-${index}`}>
                    <td>{process.name}</td>
                    <td>{process.arrival}</td>
                    <td>{process.burst}</td>
                    <td>{process.completion}</td>
                    <td>{process.turnaround}</td>
                    <td>{process.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="gantt-wrap">
            <h3 className="gantt-title">Gantt chart</h3>
            <div className="gantt-chart">
              {gantt.map((segment, index) => (
                <div
                  className="gantt-block"
                  key={`${segment.name}-${segment.start}-${index}`}
                  style={{ width: `${Math.max((segment.end - segment.start) * 56, 70)}px` }}
                >
                  <span>{segment.name}</span>
                  <span>{segment.start}–{segment.end}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </section>
  );
}
