import { useAuth } from "../../context/AuthContext.jsx";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import { requestDeleteCode } from "../../services/authService.js";
import { handleApi } from "../../utils/handleApi.js";
import TrashIcon from "../TrashIcon.jsx";

export default function DeleteAccountCard() {
  const { user, deleteAccount, deleteAccountWithCode } = useAuth();
  const confirmAction = useConfirm();
  // Accounts made with Google may have no password. Those can still be
  // deleted, by proving the email address with a code instead.
  const hasPassword = user.hasPassword;

  // The password (or the emailed code) is the extra step: a wrong one is
  // reported inside the same dialog, and a correct one deletes the account
  // and logs the browser out.
  async function handleDeleteAccount() {
    const options = {
      title: "Delete your account?",
      message: `This permanently deletes your account, ${user.name}, along with your monitors, their history and all incidents. Your inbox and Telegram will stop receiving alerts. This cannot be undone.`,
      confirmLabel: "Delete account",
      tone: "danger",
    };

    if (hasPassword) {
      await confirmAction({
        ...options,
        input: {
          label: "Confirm your password",
          type: "password",
          autoComplete: "current-password",
        },
        action: (password) => deleteAccount(password),
      });
      return;
    }

    // No password to type. Prove the mailbox instead: the dialog asks for the
    // address's code, and its second action sends that code.
    await confirmAction({
      ...options,
      message: `${options.message} We will email a 6-digit code to ${user.email} to confirm it is you.`,
      input: {
        label: "Code from the email",
        type: "text",
        autoComplete: "one-time-code",
        inputMode: "numeric",
        maxLength: 6,
      },
      action: (code) => deleteAccountWithCode(code),
      secondary: {
        label: "Email me a code",
        run: async () => {
          const result = await handleApi(requestDeleteCode, {
            success: "A code is on its way to your email",
            showError: false,
          });

          return result.ok
            ? { ok: true }
            : { ok: false, error: result.error.message };
        },
      },
    });

    // On success the user is now logged out, so ProtectedRoute sends the
    // browser to /login by itself. On cancel nothing has changed.
  }

  return (
    <div className="rounded-2xl border border-red-200 bg-linear-to-r from-red-50 to-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
            <TrashIcon />
          </span>
          <div className="min-w-0">
            <h2 className="font-semibold text-red-700">Delete account</h2>
            <p className="mt-1 text-sm text-slate-600">
              Permanently remove your account, monitors, history and incidents.
              This cannot be undone.
            </p>
            {!hasPassword ? (
              <p className="mt-2 text-xs text-slate-600">
                This account has no password, so we email a code to confirm it
                is you. You can also add a password above.
              </p>
            ) : null}
          </div>
        </div>

        {/* Icon only, with the label shown on hover and on keyboard focus. */}
        <div className="group relative shrink-0">
          <button
            type="button"
            onClick={handleDeleteAccount}
            aria-label="Delete account"
            className="rounded-lg border border-red-300 bg-white p-2 text-red-700 transition-colors hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <TrashIcon />
          </button>
          <span
            role="tooltip"
            className="pointer-events-none absolute top-full right-0 z-10 mt-2 rounded-md bg-slate-900 px-2 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
          >
            Delete account
          </span>
        </div>
      </div>
    </div>
  );
}
