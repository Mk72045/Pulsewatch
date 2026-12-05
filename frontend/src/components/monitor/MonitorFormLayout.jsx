import BackLink from "../BackLink.jsx";
import PageBackdrop from "../PageBackdrop.jsx";
import PageContainer from "../PageContainer.jsx";
import PageHero from "../PageHero.jsx";
import MonitorTips from "./MonitorTips.jsx";

// The page around the add and edit forms: a hero, the form on the coloured
// page (no card), and a short "what happens next" panel beside it.
export default function MonitorFormLayout({
  icon,
  title,
  subtitle,
  pills,
  children,
}) {
  return (
    <PageBackdrop>
      <PageHero icon={icon} title={title} subtitle={subtitle}>
        {pills}
      </PageHero>

      <PageContainer className="py-8 lg:py-10">
        <BackLink to="/dashboard">Back to dashboard</BackLink>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="min-w-0">{children}</div>
          <MonitorTips />
        </div>
      </PageContainer>
    </PageBackdrop>
  );
}
