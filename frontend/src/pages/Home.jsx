import Faq from "../components/home/Faq.jsx";
import FinalCta from "../components/home/FinalCta.jsx";
import Features from "../components/home/Features.jsx";
import Hero from "../components/home/Hero.jsx";
import HowItWorks from "../components/home/HowItWorks.jsx";
import LiveStatus from "../components/home/LiveStatus.jsx";
import ProductTour from "../components/home/ProductTour.jsx";
import StatsStrip from "../components/home/StatsStrip.jsx";
import Trust from "../components/home/Trust.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// Soft coloured blobs down the page, on alternate sides, so wide screens are
// not plain white. They are decoration only.
const blobs = [
  "top-[6%] -left-32 bg-emerald-200/50",
  "top-[16%] -right-32 bg-sky-200/60",
  "top-[30%] -left-28 bg-violet-200/50",
  "top-[46%] -right-32 bg-amber-200/50",
  "top-[60%] -left-32 bg-emerald-200/50",
  "top-[74%] -right-28 bg-sky-200/60",
  "top-[88%] -left-28 bg-violet-200/50",
];

// The landing page. The hero draws its own background. Everything after it
// sits on one shared coloured surface, and each section adds a soft tint.
export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <Hero user={user} />

      <div className="relative isolate overflow-hidden bg-linear-to-b from-sky-50 via-emerald-50/70 to-violet-50">
        {blobs.map((blob) => (
          <span
            key={blob}
            aria-hidden="true"
            className={`pointer-events-none absolute -z-10 h-96 w-96 rounded-full blur-3xl ${blob}`}
          />
        ))}

        <StatsStrip />
        <LiveStatus />
        <HowItWorks />
        <ProductTour />
        <Features />
        <Trust />
        <Faq />
        <FinalCta user={user} />
      </div>
    </>
  );
}
