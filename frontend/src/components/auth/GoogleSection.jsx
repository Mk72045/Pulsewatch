import { googleEnabled } from "../../utils/google.js";
import GoogleButton from "../GoogleButton.jsx";

// The Google button and an "or" line under it.
// Renders nothing when Google sign-in is not set up.
export default function GoogleSection({ onCredential, disabled }) {
  if (!googleEnabled) {
    return null;
  }

  return (
    <div className="space-y-4">
      <GoogleButton onCredential={onCredential} disabled={disabled} />
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-300" />
        <span className="text-xs font-medium tracking-wide text-slate-500 uppercase">
          or
        </span>
        <span className="h-px flex-1 bg-slate-300" />
      </div>
    </div>
  );
}
