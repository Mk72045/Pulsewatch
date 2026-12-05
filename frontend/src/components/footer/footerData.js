import { MONITOR_INTERVALS } from "../../utils/constants.js";
import { failedChecks, rangeList } from "../home/homeData.js";

// Everything the footer shows, in one place. Change the content here,
// not inside the components.

export const author = "Manoj Kumar";

export const privateGroups = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Add monitor", to: "/monitors/new" },
      { label: "Incidents", to: "/incidents" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Profile", to: "/profile" },
      { label: "Settings", to: "/settings" },
    ],
  },
];

export const publicGroups = [
  {
    title: "Get started",
    links: [
      { label: "Create account", to: "/register" },
      { label: "Log in", to: "/login" },
      { label: "Log in with a code", to: "/login/code" },
    ],
  },
];

// Sorted, so the first and last are the fastest and slowest.
const intervals = [...MONITOR_INTERVALS].sort((a, b) => a - b);

// Only things the app really does today. Numbers come from constants.js, so
// this text cannot disagree with the app.
// `chip` is the icon background and colour. The full class names are written
// out on purpose: Tailwind cannot find a class that is built from pieces.
export const features = [
  {
    title: "Scheduled checks",
    text: `Every ${intervals[0]} to ${intervals.at(-1)} minutes, as you choose for each URL.`,
    icon: "clock",
    chip: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Response charts",
    text: `Response time charts for ${rangeList}.`,
    icon: "chart",
    chip: "bg-sky-100 text-sky-600",
  },
  {
    title: "Incidents",
    text: `Open after ${failedChecks} and close by themselves.`,
    icon: "incidents",
    chip: "bg-amber-100 text-amber-600",
  },
  {
    title: "Email and Telegram",
    text: "Alerts when a site goes down and when it is back.",
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
  },
  {
    title: "Public status page",
    text: "Share one page with anyone. Nothing private is shown.",
    icon: "globe",
    chip: "bg-teal-100 text-teal-600",
  },
  {
    title: "Live dashboard",
    text: "Search and filter every monitor, and pause one during maintenance.",
    icon: "dashboard",
    chip: "bg-indigo-100 text-indigo-600",
  },
];

// A link is shown only when its url is filled in.
export const socials = [
  { label: "GitHub", icon: "github", url: "https://github.com/Mk72045" },
  {
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/manoj-kumar-063715389",
  },
];
