// Returns the address only if it is a normal web address (http or https).
// A value such as "javascript:..." gives null, so it can never become a link.
export function safeUrl(value) {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    // Not a valid address at all.
    return null;
  }
}
