// A guide for the person typing. The backend is the real check and still
// returns its own error, so keep these in step with its password rule.
export const PASSWORD_RULES = [
  {
    key: "length",
    label: "At least 8 characters",
    test: (value) => value.length >= 8,
  },
  {
    key: "upper",
    label: "An uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    key: "lower",
    label: "A lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    key: "special",
    label: "A special character",
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
];

export function checkPassword(value) {
  const results = PASSWORD_RULES.map((rule) => ({
    ...rule,
    ok: rule.test(value),
  }));

  return { results, passed: results.filter((rule) => rule.ok).length };
}
