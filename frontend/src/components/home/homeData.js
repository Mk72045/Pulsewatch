import {
  CHART_RANGES,
  FAILED_CHECKS_TO_ALERT,
  MAX_MONITORS,
  MONITOR_INTERVALS,
  REFRESH_SECONDS,
} from "../../utils/constants.js";

// All the texts of the Home page. Everything here is something the app
// really does. Numbers come from constants.js, so this page cannot disagree
// with the app. Class names are written in full on purpose: Tailwind cannot
// find a class that is built from pieces.

// "a, b or c". A list with one item stays as it is.
function joinOr(items) {
  if (items.length <= 1) {
    return items.join("");
  }

  return `${items.slice(0, -1).join(", ")} or ${items.at(-1)}`;
}

const WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
];

// "two", or the digit when the number is bigger than ten.
function toWord(number) {
  return WORDS[number] ?? String(number);
}

function capital(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Sorted, so the order never depends on how the array is written.
const sortedIntervals = [...MONITOR_INTERVALS].sort((a, b) => a - b);
const intervalList = joinOr(sortedIntervals);

// Shared with the other Home files, so the same wording is used everywhere.
export const rangeList = joinOr(CHART_RANGES.map((range) => range.label));
export const failedChecks = `${toWord(FAILED_CHECKS_TO_ALERT)} failed checks in a row`;
export const failedChecksSentence = capital(failedChecks);

export const stats = [
  {
    value: `${sortedIntervals[0]} min`,
    label: "fastest check",
    text: `Choose ${intervalList} minutes`,
    icon: "clock",
    tone: "emerald",
  },
  {
    value: String(FAILED_CHECKS_TO_ALERT),
    label: "failed checks in a row",
    text: "open an incident",
    icon: "incidents",
    tone: "amber",
  },
  {
    value: String(CHART_RANGES.length),
    label: "chart ranges",
    text: CHART_RANGES.map((range) => range.label).join(", "),
    icon: "chart",
    tone: "sky",
  },
  {
    value: String(MAX_MONITORS),
    label: "monitors per account",
    text: "Each on its own schedule",
    icon: "server",
    tone: "violet",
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
    text: `${failedChecksSentence} open an incident and send you an email and a Telegram message. When the site recovers, the incident closes by itself.`,
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
  },
];

// "span" makes a card two columns wide on a large screen (a bento grid).
export const features = [
  {
    title: "Scheduled checks",
    text: `Pick ${intervalList} minutes for each URL. Every check records the HTTP status and the response time, so you can see slow days as well as outages.`,
    icon: "clock",
    chip: "bg-emerald-100 text-emerald-600",
    card: "border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-white",
    span: "lg:col-span-2",
  },
  {
    title: "Uptime and charts",
    text: `See the uptime of the last 24 hours on every monitor, and a response time chart for ${rangeList}.`,
    icon: "chart",
    chip: "bg-sky-100 text-sky-600",
    card: "border-sky-100 bg-linear-to-br from-sky-50 via-white to-white",
    span: "",
  },
  {
    title: "Incidents without false alarms",
    text: `An incident opens only after ${failedChecks} and closes by itself when the site recovers. The Incidents page groups them by day and shows your longest outage and most common errors.`,
    icon: "incidents",
    chip: "bg-amber-100 text-amber-600",
    card: "border-amber-100 bg-linear-to-br from-amber-50 via-white to-white",
    span: "",
  },
  {
    title: "Email and Telegram alerts",
    text: "Get an email and a Telegram message when an incident opens. Telegram needs no phone number.",
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
    card: "border-violet-100 bg-linear-to-br from-violet-50 via-white to-white",
    span: "lg:col-span-2",
  },
  {
    title: "Public status page",
    text: "Share one page with anyone. It shows monitor names, URLs and status. No login is needed and nothing private is shown.",
    icon: "globe",
    chip: "bg-teal-100 text-teal-600",
    card: "border-teal-100 bg-linear-to-br from-teal-50 via-white to-white",
    span: "",
  },
  {
    title: "A dashboard that stays current",
    text: `See every monitor at a glance, search by name or URL, filter by Up, Down or Paused, and pause a monitor while your site is under maintenance. The list refreshes by itself every ${REFRESH_SECONDS} seconds.`,
    icon: "dashboard",
    chip: "bg-indigo-100 text-indigo-600",
    card: "border-indigo-100 bg-linear-to-br from-indigo-50 via-white to-white",
    span: "lg:col-span-2",
  },
];

export const trust = [
  {
    title: "No false alarms",
    text: `A single failed check is not enough. An incident opens only after ${failedChecks}.`,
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
    question: "How often is my site checked?",
    answer: `You choose for each monitor: ${intervalList} minutes. Every check records the HTTP status and the response time.`,
  },
  {
    question: "When do I get an alert?",
    answer: `When a monitor fails ${toWord(FAILED_CHECKS_TO_ALERT)} checks in a row. Pulsewatch then opens an incident and sends you an email and a Telegram message. A single failed check does not raise an alarm.`,
  },
  {
    question: "How many monitors can I add?",
    answer: `Up to ${MAX_MONITORS} per account. Pause a monitor while your site is under maintenance, or delete it when you no longer need it.`,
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
