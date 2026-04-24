import { useState } from "react";

type LogTone = "info" | "success" | "error";

type ActivityEntry = {
  id: number;
  title: string;
  detail: string;
  tone: LogTone;
};

type SubmissionSummary = {
  runId: string;
  testerName: string;
  buildReference: string;
  environment: string;
  suiteFocus: string;
  diagnosticsMode: string;
};

const modeCards = [
  {
    title: "Screenshot ready",
    detail: "Use targeted snapshots after meaningful UI transitions, not every click.",
  },
  {
    title: "Video on failure",
    detail: "Retain recordings for debugging where state changes happen quickly.",
  },
  {
    title: "Trace-driven debug",
    detail: "Combine network, DOM, and timing evidence from a single failing run.",
  },
];

const toneStyles: Record<LogTone, string> = {
  info: "border-white/10 bg-white/5 text-stone-100",
  success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
  error: "border-rose-500/40 bg-rose-500/10 text-rose-100",
};

const prettyName = (value: string) =>
  value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const starterLog: ActivityEntry[] = [
  {
    id: 1,
    title: "KT scenario loaded",
    detail: "Use this page to show happy path, validation failures, and reporting artifacts.",
    tone: "info",
  },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [testerName, setTesterName] = useState("");
  const [buildReference, setBuildReference] = useState("");
  const [environment, setEnvironment] = useState("staging");
  const [suiteFocus, setSuiteFocus] = useState("");
  const [notes, setNotes] = useState(
    "Capture a clean success run, then simulate an outage to compare the artifacts.",
  );
  const [attachDiagnostics, setAttachDiagnostics] = useState(true);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>(starterLog);
  const [submissionState, setSubmissionState] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [summary, setSummary] = useState<SubmissionSummary | null>(null);

  const pushLog = (entry: Omit<ActivityEntry, "id">) => {
    setActivityLog((current) => [
      { ...entry, id: current.length + 1 },
      ...current,
    ]);
  };

  const resetConsole = () => {
    setTesterName("");
    setBuildReference("");
    setEnvironment("staging");
    setSuiteFocus("");
    setNotes("Capture a clean success run, then simulate an outage to compare the artifacts.");
    setAttachDiagnostics(true);
    setSimulateFailure(false);
    setValidationErrors([]);
    setSubmissionState("idle");
    setSummary(null);
    setActivityLog(starterLog);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors: string[] = [];

    if (!testerName.trim()) {
      errors.push("Tester name is required.");
    }

    if (!buildReference.trim()) {
      errors.push("Build reference is required.");
    }

    if (!suiteFocus) {
      errors.push("Suite focus is required.");
    }

    if (errors.length > 0) {
      setValidationErrors(errors);
      setSubmissionState("error");
      setSummary(null);
      pushLog({
        title: "Validation blocked submission",
        detail: "The form intentionally surfaces accessible validation messages for E2E checks.",
        tone: "error",
      });
      return;
    }

    setValidationErrors([]);
    setIsSubmitting(true);
    setSubmissionState("idle");
    setSummary(null);
    pushLog({
      title: "Dry run queued",
      detail: `Preparing ${suiteFocus} checks for ${environment}.`,
      tone: "info",
    });

    await wait(700);

    if (simulateFailure) {
      setIsSubmitting(false);
      setSubmissionState("error");
      pushLog({
        title: "Simulated API outage",
        detail: "The UI stayed responsive and surfaced an actionable error banner.",
        tone: "error",
      });
      return;
    }

    const runId = `${environment.slice(0, 3).toUpperCase()}-${buildReference
      .trim()
      .replace(/\s+/g, "-")
      .toUpperCase()}`;

    const nextSummary: SubmissionSummary = {
      runId,
      testerName: testerName.trim(),
      buildReference: buildReference.trim(),
      environment: prettyName(environment),
      suiteFocus: prettyName(suiteFocus),
      diagnosticsMode: attachDiagnostics ? "Artifacts enabled" : "Minimal capture",
    };

    setSummary(nextSummary);
    setSubmissionState("success");
    setIsSubmitting(false);
    pushLog({
      title: "Dry run finished cleanly",
      detail: `Reportable run ${runId} is ready for screenshots, videos, and dashboard assertions.`,
      tone: "success",
    });
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(242,143,59,0.22),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(16,47,59,0.35),_transparent_42%),linear-gradient(135deg,_#0c1014,_#171b22_48%,_#28190f_100%)] px-4 py-8 text-stone-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.45fr_0.9fr]">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-cockpit backdrop-blur">
          <div className="border-b border-white/10 px-6 py-6 sm:px-8">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-200/75">React + Vite + Tailwind</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Orbit QA Command Deck
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300 sm:text-base">
                  A compact app for teaching Playwright on a realistic local UI: success flow,
                  validation errors, recoverable service failures, and report-friendly artifacts.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
                <p className="font-medium">KT flow</p>
                <p className="mt-1 text-amber-50/85">Run success tests first, then use the failure demo to generate debugging evidence.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="field-label">Tester Name</span>
                  <input
                    className="field-input"
                    name="testerName"
                    value={testerName}
                    onChange={(event) => setTesterName(event.target.value)}
                    placeholder="Ayush Gupta"
                  />
                </label>

                <label className="space-y-2">
                  <span className="field-label">Build Reference</span>
                  <input
                    className="field-input"
                    name="buildReference"
                    value={buildReference}
                    onChange={(event) => setBuildReference(event.target.value)}
                    placeholder="REL-024"
                  />
                </label>

                <label className="space-y-2">
                  <span className="field-label">Target Environment</span>
                  <select
                    className="field-input"
                    name="environment"
                    value={environment}
                    onChange={(event) => setEnvironment(event.target.value)}
                  >
                    <option value="staging">Staging</option>
                    <option value="pre-production">Pre-Production</option>
                    <option value="production-mirror">Production Mirror</option>
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="field-label">Suite Focus</span>
                  <select
                    className="field-input"
                    name="suiteFocus"
                    value={suiteFocus}
                    onChange={(event) => setSuiteFocus(event.target.value)}
                  >
                    <option value="">Select a focus area</option>
                    <option value="smoke">Smoke</option>
                    <option value="visual-regression">Visual Regression</option>
                    <option value="checkout-regression">Checkout Regression</option>
                  </select>
                </label>
              </div>

              <label className="space-y-2">
                <span className="field-label">Notes</span>
                <textarea
                  className="field-input min-h-32 resize-y"
                  name="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>

              <div className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 rounded border-white/20 bg-transparent text-amber-400 focus:ring-amber-300"
                    checked={attachDiagnostics}
                    onChange={(event) => setAttachDiagnostics(event.target.checked)}
                  />
                  <span>
                    <span className="field-label">Attach diagnostics to the run</span>
                    <span className="mt-1 block text-sm text-stone-400">
                      Use this to explain screenshots, trace files, and videos in the HTML report.
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 rounded border-white/20 bg-transparent text-rose-400 focus:ring-rose-300"
                    checked={simulateFailure}
                    onChange={(event) => setSimulateFailure(event.target.checked)}
                  />
                  <span>
                    <span className="field-label">Simulate API outage</span>
                    <span className="mt-1 block text-sm text-stone-400">
                      Enables the deterministic error path used in the reporting demo.
                    </span>
                  </span>
                </label>
              </div>

              {validationErrors.length > 0 ? (
                <div className="rounded-[1.25rem] border border-rose-500/40 bg-rose-500/10 p-4" role="alert">
                  <p className="text-sm font-semibold text-rose-100">Validation issues detected</p>
                  <ul className="mt-2 space-y-1 text-sm text-rose-50">
                    {validationErrors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {submissionState === "error" && validationErrors.length === 0 ? (
                <div className="rounded-[1.25rem] border border-rose-500/40 bg-rose-500/10 p-4" role="alert">
                  <p className="text-sm font-semibold text-rose-100">Submission failed gracefully</p>
                  <p className="mt-1 text-sm text-rose-50">
                    The simulated service outage kept the UI interactive and produced a clean error state for Playwright reporting.
                  </p>
                </div>
              ) : null}

              {submissionState === "success" ? (
                <div className="rounded-[1.25rem] border border-emerald-500/35 bg-emerald-500/10 p-4 text-emerald-50">
                  <p className="text-sm font-semibold">Dry run queued successfully</p>
                  <p className="mt-1 text-sm">
                    The command deck is now in a stable success state for screenshots and regression checks.
                  </p>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="action-button action-button-primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Launching..." : "Launch Dry Run"}
                </button>
                <button className="action-button action-button-secondary" type="button" onClick={resetConsole}>
                  Reset Console
                </button>
              </div>
            </form>

            <aside className="space-y-4">
              <div className="grid gap-3">
                {modeCards.map((card) => (
                  <article key={card.title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">Artifact mode</p>
                    <h2 className="mt-2 text-lg font-semibold text-white">{card.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-stone-300">{card.detail}</p>
                  </article>
                ))}
              </div>

              <article
                className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5"
                data-testid="summary-card"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Latest submission</h2>
                  <span
                    className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                      submissionState === "success"
                        ? "bg-emerald-500/20 text-emerald-100"
                        : submissionState === "error"
                          ? "bg-rose-500/20 text-rose-100"
                          : "bg-white/10 text-stone-200"
                    }`}
                  >
                    {submissionState === "idle" ? "Waiting" : prettyName(submissionState)}
                  </span>
                </div>

                {summary ? (
                  <dl className="mt-4 grid gap-3 text-sm text-stone-200">
                    <div className="summary-row">
                      <dt>Run ID</dt>
                      <dd>{summary.runId}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Tester</dt>
                      <dd>{summary.testerName}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Build</dt>
                      <dd>{summary.buildReference}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Environment</dt>
                      <dd>{summary.environment}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Suite</dt>
                      <dd>{summary.suiteFocus}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Artifact Mode</dt>
                      <dd>{summary.diagnosticsMode}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-stone-400">
                    Submit the form to populate this card. The Playwright suite uses this panel for stable assertions and screenshots.
                  </p>
                )}
              </article>

              <article className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5" data-testid="activity-log">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Activity log</h2>
                  <span className="text-xs uppercase tracking-[0.25em] text-stone-400">Live</span>
                </div>
                <div className="mt-4 space-y-3">
                  {activityLog.map((entry) => (
                    <div key={entry.id} className={`rounded-2xl border px-4 py-3 ${toneStyles[entry.tone]}`}>
                      <p className="text-sm font-semibold">{entry.title}</p>
                      <p className="mt-1 text-sm leading-6">{entry.detail}</p>
                    </div>
                  ))}
                </div>
              </article>
            </aside>
          </div>
        </section>

        <section className="space-y-4">
          <article className="rounded-[2rem] border border-white/10 bg-black/20 p-6 shadow-cockpit">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-200/70">How to teach it</p>
            <ol className="mt-4 space-y-4 text-sm leading-6 text-stone-300">
              <li>1. Show the form in headed mode and explain why role-based locators stay readable.</li>
              <li>2. Run the success test and point to the saved screenshot plus the HTML report.</li>
              <li>3. Run the failure-demo spec to capture screenshot, video, and trace from one intentional failure.</li>
              <li>4. Open the report and correlate the UI state with Playwright's artifacts.</li>
            </ol>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-amber-400/10 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">Why this app exists</p>
            <p className="mt-4 text-sm leading-6 text-amber-50/90">
              Public websites are useful for simple demos, but local apps are where teams teach deterministic automation, controlled failures, and better reporting.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}

