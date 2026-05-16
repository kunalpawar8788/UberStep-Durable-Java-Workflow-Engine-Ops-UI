import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Car,
  CheckCircle2,
  Circle,
  Database,
  Play,
  RotateCcw,
  AlertTriangle,
  Activity,
  Clock3,
} from 'lucide-react'

const WORKFLOW_STEPS = [
  'Validate Rider',
  'Price Calculation',
  'Driver Matching',
  'Payment Hold',
  'Dispatch',
]

const CHECKPOINTS = [
  { riderId: 'R-1021', accountStatus: 'verified', riskScore: 0.02 },
  { baseFare: 7.5, surge: 1.35, distanceKm: 9.2, finalFare: 13.78 },
  { driverId: 'D-8802', etaMin: 3, matchScore: 0.94, vehicle: 'Uber Go' },
  { paymentToken: 'tok_x9s2', holdAmount: 13.78, holdState: 'authorized' },
  { tripId: 'TRIP-772191', dispatchState: 'driver_notified', riderNotified: true },
]

function UberRideOpsDashboard() {
  const [selectedStep, setSelectedStep] = useState(0)
  const [runningStep, setRunningStep] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)
  const [isCrashed, setIsCrashed] = useState(false)
  const [logs, setLogs] = useState([])
  const intervalRef = useRef(null)
  const logTailRef = useRef(null)

  const isWorkflowComplete = completedCount >= WORKFLOW_STEPS.length

  const appendLog = (type, message) => {
    const stamp = new Date().toLocaleTimeString('en-US', { hour12: false })
    setLogs((prev) => [...prev, `[${stamp}] - ${type}: ${message}`])
  }

  const stopRunner = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const startRunner = (startIndex) => {
    stopRunner()
    if (startIndex >= WORKFLOW_STEPS.length) return

    setRunningStep(startIndex)

    intervalRef.current = setInterval(() => {
      setCompletedCount((prev) => {
        const next = prev + 1
        appendLog('SUCCESS', `Step ${next} persisted to SQLite.`)

        if (next >= WORKFLOW_STEPS.length) {
          stopRunner()
          appendLog('SUCCESS', 'Dispatch complete. Ride workflow durable state finalized.')
          return next
        }

        setRunningStep(next)
        setSelectedStep(next)
        return next
      })
    }, 1800)
  }

  useEffect(() => {
    appendLog('INFO', 'Uber Ride Ops Durable Workflow initialized.')
    appendLog('INFO', 'SQLite checkpoint store connected.')
    return () => stopRunner()
  }, [])

  useEffect(() => {
    logTailRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  const onStart = () => {
    if (isCrashed) return
    appendLog('INFO', 'Workflow start requested.')
    startRunner(completedCount)
  }

  const onCrash = () => {
    stopRunner()
    setIsCrashed(true)
    appendLog('ERROR', `SIMULATED CRASH at step ${Math.min(completedCount + 1, 5)}.`)
    appendLog('INFO', 'Engine offline. Last durable checkpoint retained in SQLite.')
  }

  const onRecover = () => {
    setIsCrashed(false)
    appendLog('INFO', `Recovery initiated. Replaying ${completedCount} completed durable checkpoints.`)
    if (completedCount < WORKFLOW_STEPS.length) {
      setRunningStep(completedCount)
      setSelectedStep(completedCount)
      appendLog('SUCCESS', `Resumed from step ${completedCount + 1} without data loss.`)
      startRunner(completedCount)
    } else {
      appendLog('SUCCESS', 'Workflow already complete. No replay needed.')
    }
  }

  const stepStatus = (index) => {
    if (index < completedCount) return 'completed'
    if (!isCrashed && index === runningStep && !isWorkflowComplete) return 'running'
    return 'pending'
  }

  const checkpointView = useMemo(() => {
    const idx = Math.min(selectedStep, CHECKPOINTS.length - 1)
    return {
      workflowId: 'UBER-RIDE-OPS-2026-03-31',
      selectedStep: WORKFLOW_STEPS[idx],
      selectedStepNumber: idx + 1,
      engineStatus: isCrashed ? 'OFFLINE' : isWorkflowComplete ? 'COMPLETED' : 'RUNNING',
      completedSteps: completedCount,
      checkpointData: CHECKPOINTS[idx],
      lastUpdated: new Date().toISOString(),
    }
  }, [selectedStep, isCrashed, isWorkflowComplete, completedCount])

  return (
    <div className={`min-h-screen text-slate-100 ${isCrashed ? 'bg-red-950' : 'bg-slate-950'}`}>
      <header className={`border-b p-5 ${isCrashed ? 'border-red-600' : 'border-slate-800'}`}>
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Car className="h-8 w-8 text-emerald-500" />
            <div>
              <h1 className="text-2xl font-bold">Uber Ride Ops Dashboard</h1>
              <p className="text-sm text-slate-400">Durable 5-Step Workflow Monitor</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onCrash}
              className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 font-semibold hover:bg-red-500"
            >
              <AlertTriangle className="h-4 w-4" />
              SIMULATE CRASH
            </button>
            <button
              onClick={onRecover}
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 font-semibold hover:bg-emerald-500"
            >
              <RotateCcw className="h-4 w-4" />
              RECOVER & RESUME
            </button>
            <button
              onClick={onStart}
              disabled={isCrashed || isWorkflowComplete}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-4 w-4" />
              START
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-5 p-5 lg:grid-cols-4">
        <aside className="rounded-lg border border-slate-800 bg-slate-900 p-4 lg:col-span-1">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Activity className="h-5 w-5 text-emerald-500" />
            Step Progress
          </h2>
          <div className="space-y-3">
            {WORKFLOW_STEPS.map((label, index) => {
              const status = stepStatus(index)
              return (
                <button
                  key={label}
                  onClick={() => setSelectedStep(index)}
                  className={`w-full rounded-md border p-3 text-left transition ${
                    status === 'completed'
                      ? 'border-emerald-500 bg-emerald-950/40'
                      : status === 'running'
                        ? 'border-blue-500 bg-blue-950/40'
                        : 'border-slate-700 bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : status === 'running' ? (
                      <span className="relative flex h-5 w-5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                        <span className="relative inline-flex h-5 w-5 rounded-full bg-blue-500" />
                      </span>
                    ) : (
                      <Circle className="h-5 w-5 text-slate-500" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">{index + 1}. {label}</p>
                      <p className="text-xs text-slate-400 capitalize">{status}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        <section className="rounded-lg border border-slate-800 bg-slate-900 p-4 lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold">Workflow Overview</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-slate-700 bg-slate-950 p-3">
              <p className="text-xs text-slate-400">Engine State</p>
              <p className={`mt-1 text-xl font-bold ${isCrashed ? 'text-red-400' : 'text-emerald-400'}`}>
                {isCrashed ? 'OFFLINE' : isWorkflowComplete ? 'COMPLETED' : 'ONLINE'}
              </p>
            </div>
            <div className="rounded-md border border-slate-700 bg-slate-950 p-3">
              <p className="text-xs text-slate-400">Completed Steps</p>
              <p className="mt-1 text-xl font-bold text-emerald-400">{completedCount}/5</p>
            </div>
            <div className="rounded-md border border-slate-700 bg-slate-950 p-3">
              <p className="text-xs text-slate-400">Current Step</p>
              <p className="mt-1 text-xl font-bold text-blue-400">{Math.min(runningStep + 1, 5)}</p>
            </div>
          </div>

          <div className="mt-5 rounded-md border border-slate-700 bg-slate-950 p-4">
            <p className="text-sm text-slate-300">
              Durable workflow currently focused on: <span className="font-semibold text-emerald-400">{WORKFLOW_STEPS[Math.min(runningStep, 4)]}</span>
            </p>
          </div>
        </section>

        <aside className="rounded-lg border border-slate-800 bg-slate-900 p-4 lg:col-span-1">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Database className="h-5 w-5 text-emerald-500" />
            SQLite Checkpoint Data
          </h2>
          <pre className="max-h-[380px] overflow-auto rounded-md border border-slate-700 bg-slate-950 p-3 text-xs text-emerald-300">
{JSON.stringify(checkpointView, null, 2)}
          </pre>
        </aside>
      </main>

      <footer className="mx-auto max-w-7xl p-5 pt-0">
        <div className="rounded-lg border border-slate-800 bg-black p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-400">
            <Clock3 className="h-4 w-4" />
            System Event Log
          </h3>
          <div className="h-48 overflow-auto rounded border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-200">
            {logs.map((entry, i) => (
              <div key={`${entry}-${i}`}>{entry}</div>
            ))}
            <div ref={logTailRef} />
          </div>
        </div>
      </footer>
    </div>
  )
}

export default UberRideOpsDashboard
