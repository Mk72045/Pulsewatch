import { useEffect, useState } from "react";
import {
  fetchStatusSettings,
  updateStatusSettings,
} from "../../services/statusService.js";
import { handleApi } from "../../utils/handleApi.js";
import NavIcon from "../navbar/NavIcon.jsx";
import SettingsCard from "./SettingsCard.jsx";

// The public address is built from the current origin, so it points at the
// frontend the user is already using, whether that is localhost or production.
function publicUrl(token) {
  return `${window.location.origin}/status/${token}`;
}

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";
const actionButton = `inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 ${focus}`;

// A picture of the public page. The monitors are made up, and it says so.
const example = [
  { name: "my-website", url: "example.com", up: true },
  { name: "api", url: "api.example.com", up: false },
];

export default function StatusPageSettings() {
  const [settings, setSettings] = useState(null);
  const [loadState, setLoadState] = useState("loading");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      const result = await handleApi(fetchStatusSettings, { showError: false });

      if (result.ok) {
        setSettings(result.data);
        setLoadState("ready");
      } else {
        setLoadState("error");
      }
    }

    load();
  }, []);

  async function handleToggle() {
    setBusy(true);

    const next = !settings.enabled;
    const result = await handleApi(() => updateStatusSettings(next), {
      success: next ? "Status page turned on" : "Status page turned off",
    });

    setBusy(false);

    if (result.ok) {
      setSettings(result.data);
      setCopied(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(publicUrl(settings.token));
      setCopied(true);
      // Falls back to the label after a moment, so the tick is not permanent.
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused. The address is on screen and selectable,
      // so the user can still copy it by hand.
      setCopied(false);
    }
  }

  const ready = loadState === "ready";
  const enabled = ready && settings.enabled;

  const badge = (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
        enabled
          ? "bg-emerald-100 text-emerald-800"
          : "bg-slate-200 text-slate-700"
      }`}
    >
      {ready ? (enabled ? "On" : "Off") : "—"}
    </span>
  );

  return (
    <SettingsCard
      tone="teal"
      icon="globe"
      title="Public status page"
      badge={badge}
    >
      <p className="text-sm text-slate-600">
        A page you can share with anyone. It shows monitor names, urls and
        status. No login needed, and nothing private is shown.
      </p>

      {loadState === "loading" ? (
        <div className="mt-4 h-10 animate-pulse rounded-xl bg-slate-100 motion-reduce:animate-none" />
      ) : null}

      {loadState === "error" ? (
        <p className="mt-3 text-sm text-slate-600">
          Could not load this setting. Reload the page to try again.
        </p>
      ) : null}

      {ready ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-slate-200">
          <span className="text-sm font-medium text-slate-800">
            {enabled ? "Status page is on" : "Status page is off"}
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Public status page"
            onClick={handleToggle}
            disabled={busy}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 motion-reduce:transition-none ${focus} ${
              enabled ? "bg-emerald-500" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
                enabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      ) : null}

      {enabled ? (
        <>
          <div className="mt-4">
            <label
              htmlFor="public-status-url"
              className="text-xs font-semibold text-slate-600"
            >
              Share this address
            </label>
            <div className="mt-1 flex flex-wrap gap-2">
              <input
                id="public-status-url"
                readOnly
                value={publicUrl(settings.token)}
                onFocus={(event) => event.target.select()}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className={actionButton}
              >
                <NavIcon name={copied ? "check" : "plus"} className="h-4 w-4" />
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={publicUrl(settings.token)}
                target="_blank"
                rel="noopener noreferrer"
                className={actionButton}
              >
                <NavIcon name="external-link" className="h-4 w-4" />
                Open page
              </a>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              What visitors see (example)
            </p>
            <ul className="mt-2 space-y-1.5">
              {example.map((row) => (
                <li
                  key={row.name}
                  className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-slate-200"
                >
                  <span className="min-w-0 truncate">
                    <span className="font-medium text-slate-900">
                      {row.name}
                    </span>{" "}
                    <span className="text-slate-500">{row.url}</span>
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold ${
                      row.up ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        row.up ? "bg-emerald-500" : "bg-red-500"
                      }`}
                    />
                    {row.up ? "Up" : "Down"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </SettingsCard>
  );
}
