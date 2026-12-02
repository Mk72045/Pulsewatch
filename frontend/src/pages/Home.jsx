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

// The landing page. Each section draws its own background and width, so the
// page uses the full screen. Layout does not add a column around it.
export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <Hero user={user} />
      <StatsStrip />
      <LiveStatus />
      <HowItWorks />
      <ProductTour />
      <Features />
      <Trust />
      <Faq />
      <FinalCta user={user} />
    </>
  );
}
