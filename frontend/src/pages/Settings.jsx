import NavIcon from "../components/navbar/NavIcon.jsx";
import PageBackdrop from "../components/PageBackdrop.jsx";
import PageContainer from "../components/PageContainer.jsx";
import PageHero from "../components/PageHero.jsx";
import AlertsExplainer from "../components/settings/AlertsExplainer.jsx";
import DeleteAccountCard from "../components/settings/DeleteAccountCard.jsx";
import EmailSettings from "../components/settings/EmailSettings.jsx";
import SettingsGroup from "../components/settings/SettingsGroup.jsx";
import SettingsSidebar from "../components/settings/SettingsSidebar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import PasswordSettings from "../components/settings/PasswordSettings.jsx";
import StatusPageSettings from "../components/settings/StatusPageSettings.jsx";
import TelegramSettings from "../components/settings/TelegramSettings.jsx";

const pill =
  "inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200";

export default function Settings() {
  const { user } = useAuth();

  return (
    <PageBackdrop>
      <PageHero
        icon="settings"
        title="Settings"
        subtitle="Pulsewatch tells you here when a monitor goes down or comes back up. Manage where the alerts go and how your account is protected."
      >
        <span className={pill}>
          <NavIcon name="mail" className="h-3.5 w-3.5 shrink-0 text-sky-600" />
          <span className="truncate">{user.email}</span>
        </span>
        <span className={pill}>
          <NavIcon
            name="bell"
            className="h-3.5 w-3.5 shrink-0 text-emerald-600"
          />
          Email alerts are always on
        </span>
      </PageHero>

      <PageContainer className="py-8 lg:py-10">
        {/* Two columns: the sidebar, and everything else. The delete card is
            inside the content column, so it is exactly as wide as the two
            frames above it. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="min-w-0">
            <SettingsSidebar user={user} />
          </div>

          <div className="min-w-0 space-y-6">
            {/* Two frames side by side from 1280px, stretched to the same height. */}
            <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2 xl:items-stretch">
              <SettingsGroup
                id="alerts"
                tone="emerald"
                icon="bell"
                title="Alerts"
                text="Where Pulsewatch sends a message when an incident opens or closes."
              >
                <EmailSettings email={user.email} />
                <TelegramSettings />
                <AlertsExplainer />
              </SettingsGroup>

              <SettingsGroup
                id="account"
                tone="violet"
                icon="key"
                title="Account"
                text="Your public status page and how you sign in."
              >
                <StatusPageSettings />
                <PasswordSettings />
              </SettingsGroup>
            </div>

            {/* Kept apart from the settings above, so it is not clicked by mistake. */}
            <div id="danger" className="scroll-mt-24">
              <DeleteAccountCard />
            </div>
          </div>
        </div>
      </PageContainer>
    </PageBackdrop>
  );
}
