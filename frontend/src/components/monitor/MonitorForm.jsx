import { useState } from "react";
import { MONITOR_INTERVALS } from "../../utils/constants.js";
import FormField from "../FormField.jsx";
import SubmitButton from "../SubmitButton.jsx";

// Used for both adding and editing. `initial` is set only when editing.
// onSubmit must return the handleApi result, so this form can show field errors.
export default function MonitorForm({
  submitLabel,
  initial,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    url: initial?.url ?? "",
    intervalMinutes: initial?.intervalMinutes ?? 5,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Stops a double click from sending the request twice.
    if (submitting) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    // A radio gives a string, but the backend expects a number.
    const result = await onSubmit({
      ...form,
      intervalMinutes: Number(form.intervalMinutes),
    });

    setSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fields);
    }
  }

  const intervalError = fieldErrors.intervalMinutes;

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-2">
      <FormField
        id="name"
        label="Name"
        type="text"
        icon="server"
        required
        maxLength={60}
        placeholder="My website"
        hint="A short name to recognise this monitor."
        value={form.name}
        onChange={handleChange}
        error={fieldErrors.name}
      />
      <FormField
        id="url"
        label="URL"
        type="url"
        required
        placeholder="https://example.com"
        hint="The address Pulsewatch will check, starting with https://"
        value={form.url}
        onChange={handleChange}
        error={fieldErrors.url}
      />

      {/* Real radio buttons: the keyboard and screen readers work. The input
          is hidden, and the box next to it is styled by "peer". */}
      <fieldset
        className="lg:col-span-2"
        aria-describedby="intervalMinutes-message"
      >
        <legend className="text-sm font-semibold text-slate-700">
          Check every
        </legend>

        <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {MONITOR_INTERVALS.map((minutes) => (
            <label key={minutes} className="cursor-pointer">
              <input
                type="radio"
                name="intervalMinutes"
                value={minutes}
                checked={Number(form.intervalMinutes) === minutes}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className="flex flex-col items-center rounded-xl border border-slate-300 bg-white px-3 py-3 text-center shadow-sm transition-colors hover:border-slate-400 peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:ring-1 peer-checked:ring-emerald-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-600 motion-reduce:transition-none">
                <span className="text-xl font-bold text-slate-900">
                  {minutes}
                </span>
                <span className="text-xs text-slate-600">
                  {minutes === 1 ? "minute" : "minutes"}
                </span>
              </span>
            </label>
          ))}
        </div>

        {intervalError ? (
          <p
            id="intervalMinutes-message"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {intervalError}
          </p>
        ) : (
          <p
            id="intervalMinutes-message"
            className="mt-1.5 text-xs text-slate-600"
          >
            How often Pulsewatch checks this address.
          </p>
        )}
      </fieldset>

      {/* On phones the buttons stack with the main action on top. */}
      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end lg:col-span-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:py-2.5"
        >
          Cancel
        </button>
        <SubmitButton
          loading={submitting}
          loadingText="Saving..."
          className="sm:w-auto sm:px-8"
        >
          {submitLabel}
        </SubmitButton>
      </div>
    </form>
  );
}
