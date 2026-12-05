import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { handleApi } from "../../utils/handleApi.js";
import FormField from "../FormField.jsx";
import PasswordChecklist from "../PasswordChecklist.jsx";
import SubmitButton from "../SubmitButton.jsx";
import SettingsCard from "./SettingsCard.jsx";

// Lets a Google account add a password, so Google stops being the only way in.
// Accounts that already have one can change it here too. Either way the
// password field is the same form; `hasPassword` only changes the wording.
export default function PasswordSettings() {
  const { user, changePassword } = useAuth();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const hasPassword = user.hasPassword;

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    // currentPassword is only sent for an account that already has one.
    const result = await handleApi(
      () =>
        changePassword({
          newPassword: form.newPassword,
          ...(hasPassword ? { currentPassword: form.currentPassword } : {}),
        }),
      {
        success: hasPassword ? "Password changed" : "Password added",
        showError: false,
      },
    );

    setSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fields);
      // A wrong current password comes back as a message, not a field error.
      if (result.error.code === "WRONG_PASSWORD") {
        setFieldErrors({ currentPassword: result.error.message });
      }
      return;
    }

    // The form starts clean, ready for the next change.
    setForm({ currentPassword: "", newPassword: "" });
  }

  const badge = (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
        hasPassword
          ? "bg-emerald-100 text-emerald-800"
          : "bg-amber-100 text-amber-800"
      }`}
    >
      {hasPassword ? "Set" : "Not set"}
    </span>
  );

  return (
    <SettingsCard
      tone="violet"
      icon="key"
      title={hasPassword ? "Change password" : "Add a password"}
      badge={badge}
    >
      <p className="text-sm text-slate-600">
        {hasPassword
          ? "Use a strong password you do not use anywhere else."
          : "You signed up with Google. Add a password so you can also log in with your email."}
      </p>

      {!hasPassword ? (
        <p className="mt-2 text-xs text-slate-600">
          This also lets you delete your account later, which asks for a
          password.
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {hasPassword ? (
          <FormField
            id="currentPassword"
            label="Current password"
            type="password"
            autoComplete="current-password"
            required
            value={form.currentPassword}
            onChange={handleChange}
            error={fieldErrors.currentPassword}
          />
        ) : null}

        <div>
          <FormField
            id="newPassword"
            label={hasPassword ? "New password" : "Password"}
            type="password"
            autoComplete="new-password"
            required
            value={form.newPassword}
            onChange={handleChange}
            error={fieldErrors.newPassword}
          />
          <PasswordChecklist value={form.newPassword} />
        </div>

        <SubmitButton
          loading={submitting}
          loadingText="Saving..."
          className="sm:w-auto sm:px-6"
        >
          {hasPassword ? "Change password" : "Add password"}
        </SubmitButton>
      </form>
    </SettingsCard>
  );
}
