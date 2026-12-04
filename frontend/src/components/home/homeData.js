// All the texts of the Home page. Everything here is something the app
// really does. Class names are written in full on purpose: Tailwind cannot
// find a class that is built from pieces.

export const stats = [
  {
    value: "2",
    label: "alert channels",
    text: "Email and Telegram",
    icon: "bell",
    tone: "violet",
  },
  {
    value: "2",
    label: "failed checks in a row",
    text: "open an incident",
    icon: "incidents",
    tone: "amber",
  },
  {
    value: "3",
    label: "chart ranges",
    text: "6 hours, 24 hours, 7 days",
    icon: "chart",
    tone: "sky",
  },
];

export const steps = [
  {
    title: "Add a URL",
    text: "Give the monitor a name, the address to watch and how often to check it.",
    icon: "plus",
    chip: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "We keep checking",
    text: "Pulsewatch calls your site on schedule and records the status and the response time of every check.",
    icon: "clock",
    chip: "bg-sky-100 text-sky-600",
  },
  {
    title: "Get alerted",
    text: "Two failed checks in a row open an incident and send you an email and a Telegram message. When the site recovers, the incident closes by itself.",
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
  },
];

export const features = [
  {
    title: "Scheduled checks",
    text: "Choose how often each URL is checked. Every check records the HTTP status and the response time.",
    icon: "clock",
    chip: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Uptime and charts",
    text: "See the uptime of the last 24 hours and a response time chart for 6 hours, 24 hours or 7 days.",
    icon: "chart",
    chip: "bg-sky-100 text-sky-600",
  },
  {
    title: "Incidents without false alarms",
    text: "An incident opens only after two failed checks in a row, and it closes by itself when the site recovers.",
    icon: "incidents",
    chip: "bg-amber-100 text-amber-600",
  },
  {
    title: "Email and Telegram alerts",
    text: "Get an email and a Telegram message when an incident opens. Telegram needs no phone number.",
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
  },
  {
    title: "Public status page",
    text: "Share one page with anyone. It shows monitor names, URLs and status. No login is needed and nothing private is shown.",
    icon: "globe",
    chip: "bg-teal-100 text-teal-600",
  },
  {
    title: "Simple, safe sign-in",
    text: "Log in with a password, a 6-digit code sent to your email, or Google. New accounts confirm their email first.",
    icon: "key",
    chip: "bg-rose-100 text-rose-600",
  },
];

export const trust = [
  {
    title: "No false alarms",
    text: "One failed check is not enough. Two in a row open an incident.",
  },
  {
    title: "Nothing private is shared",
    text: "The public status page shows only monitor names, URLs and status.",
  },
  {
    title: "Verified accounts",
    text: "Every new email address is confirmed with a 6-digit code before the account can be used.",
  },
  {
    title: "You stay in control",
    text: "Delete your account from Settings and your monitors, history and incidents are removed for good.",
  },
];

export const faq = [
  {
    question: "When do I get an alert?",
    answer:
      "When a monitor fails two checks in a row. Pulsewatch then opens an incident and sends you an email and a Telegram message. One failed check alone does not raise an alarm.",
  },
  {
    question: "Do I need a phone number for Telegram?",
    answer:
      "No. You connect Telegram from Settings and can send yourself a test message. No phone number is needed.",
  },
  {
    question: "What does the public status page show?",
    answer:
      "Monitor names, URLs and status. Anyone with the link can open it without logging in, and nothing private is shown. You can turn it on or off in Settings.",
  },
  {
    question: "How can I log in?",
    answer:
      "With a password, with a 6-digit code sent to your email, or with Google. The email code works for every account, even if you forgot your password.",
  },
  {
    question: "Can I delete my account and my data?",
    answer:
      "Yes. In Settings you can delete your account. This removes your monitors, history and incidents for good.",
  },
];
