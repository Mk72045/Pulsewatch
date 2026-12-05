import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext.jsx";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import {
  disconnectTelegram,
  sendTelegramTest,
  startTelegramLink,
} from "../../services/notificationService.js";
import { handleApi } from "../../utils/handleApi.js";
import NavIcon from "../navbar/NavIcon.jsx";
import SettingsCard from "./SettingsCard.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// The shape of every button, then the colours. Kept apart on purpose: two
// colour classes on one element would fight each other.
const base = `inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${focus}`;
const neutral =
  "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50";
const danger = "border border-red-200 bg-white text-red-700 hover:bg-red-50";
const dark =
  "bg-slate-900 font-semibold text-white shadow-sm hover:bg-slate-800";

const linkSteps = [
  "Open the link below.",
  "Press Start in Telegram.",
  "This page updates by itself.",
];

export default function TelegramSettings() {
  const { user, refreshUser } = useAuth();
  const confirmAction = useConfirm();
  // The Telegram link, once the user has asked for one.
  const [linkUrl, setLinkUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const connected = user.telegramConnected;

  // After the link is shown, ask every 3 seconds whether Start was pressed.
  useEffect(() => {
    if (!linkUrl || connected) {
      return;
    }

    const timer = setInterval(async () => {
      const updated = await refreshUser();

      if (updated?.telegramConnected) {
        toast.success("Telegram connected");
        setLinkUrl("");
      }
    }, 3000);

    // The link is valid for 10 minutes, so stop asking after that.
    const giveUp = setTimeout(() => setLinkUrl(""), 10 * 60 * 1000);

    return () => {
      clearInterval(timer);
      clearTimeout(giveUp);
    };
  }, [linkUrl, connected, refreshUser]);

  async function handleConnect() {
    setBusy(true);

    const result = await handleApi(startTelegramLink);

    setBusy(false);

    if (result.ok) {
      setLinkUrl(result.data.url);
    }
  }

  async function handleTest() {
    setBusy(true);
    await handleApi(sendTelegramTest, {
      success: "Test message sent to Telegram",
    });
    setBusy(false);
  }

  async function handleDisconnect() {
    const confirmed = await confirmAction({
      title: "Disconnect Telegram?",
      message:
        "You will stop getting alerts on Telegram. Email alerts stay on.",
      confirmLabel: "Disconnect",
      tone: "danger",
    });

    if (!confirmed) {
      return;
    }

    setBusy(true);

    const result = await handleApi(disconnectTelegram, {
      success: "Telegram disconnected",
    });

    setBusy(false);

    if (result.ok) {
      await refreshUser();
    }
  }

  const badge = (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
        connected
          ? "bg-emerald-100 text-emerald-800"
          : "bg-slate-200 text-slate-700"
      }`}
    >
      {connected ? "Connected" : "Not connected"}
    </span>
  );

  return (
    <SettingsCard tone="sky" icon="bell" title="Telegram" badge={badge}>
      <p className="text-sm text-slate-600">
        Get an instant alert as a Telegram message on your phone. No phone
        number is needed.
      </p>

      {connected ? (
        <>
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800 ring-1 ring-emerald-100">
            <NavIcon name="check" className="h-4 w-4 shrink-0" />
            Alerts are also sent to your Telegram.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={busy}
              className={`${base} ${neutral}`}
            >
              Send test message
            </button>
            <button
              type="button"
              onClick={handleDisconnect}
              disabled={busy}
              className={`${base} ${danger}`}
            >
              Disconnect
            </button>
          </div>
        </>
      ) : null}

      {!connected && !linkUrl ? (
        <button
          type="button"
          onClick={handleConnect}
          disabled={busy}
          className={`mt-3 ${base} ${dark}`}
        >
          Connect Telegram
        </button>
      ) : null}

      {!connected && linkUrl ? (
        <div className="mt-3">
          <ol className="space-y-2">
            {linkSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-3 text-sm text-slate-700"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <a
            href={linkUrl}
            target="_blank"
            rel="noreferrer"
            className={`mt-4 ${base} ${dark}`}
          >
            Open Telegram
            <NavIcon name="external-link" className="h-4 w-4" />
          </a>

          <p className="mt-3 flex items-center gap-2 text-xs text-slate-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500 motion-reduce:animate-none" />
            Waiting for you to press Start...
          </p>
        </div>
      ) : null}
    </SettingsCard>
  );
}
