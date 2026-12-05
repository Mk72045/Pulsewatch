import { useAuth } from "../../context/AuthContext.jsx";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import { requestDeleteCode } from "../../services/authService.js";
import { handleApi } from "../../utils/handleApi.js";
import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600";

// What a deletion removes. The same things the confirm dialog tells the user.
const removed = [
  "Your monitors",
  "Check history",
  "All incidents",
  "Email and Telegram alerts",
];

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
    <section
      aria-labelledby="danger-title"
      className="overflow-hidden rounded-3xl border border-red-200 bg-linear-to-r from-red-50 via-white to-white shadow-sm"
    >
      <span
        aria-hidden="true"
        className="block h-1 bg-linear-to-r from-red-400 to-orange-400"
      />

      <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex min-w-0 items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
            <NavIcon name="trash" className="h-5 w-5" />
          </span>

          <div className="min-w-0">
            <h2
              id="danger-title"
              className="text-lg font-semibold text-red-700"
            >
              Delete account
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Permanently remove your account and everything that belongs to it.
              This cannot be undone.
            </p>

            <ul className="mt-3 flex flex-wrap gap-2">
              {removed.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 ring-1 ring-red-100"
                >
                  {item}
                </li>
              ))}
            </ul>

            {!hasPassword ? (
              <p className="mt-3 text-xs text-slate-600">
                This account has no password, so we email a code to confirm it
                is you. You can also add a password above.
              </p>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDeleteAccount}
          className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-5 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 sm:w-auto ${focus}`}
        >
          <NavIcon name="trash" className="h-4 w-4" />
          Delete account
        </button>
      </div>
    </section>
  );
}
