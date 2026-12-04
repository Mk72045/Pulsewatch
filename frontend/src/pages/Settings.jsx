import PageBackdrop from "../components/PageBackdrop.jsx";
import PageHero from "../components/PageHero.jsx";
import PasswordSettings from "../components/PasswordSettings.jsx";
import DeleteAccountCard from "../components/settings/DeleteAccountCard.jsx";
import EmailSettings from "../components/settings/EmailSettings.jsx";
import SettingsGroup from "../components/settings/SettingsGroup.jsx";
import StatusPageSettings from "../components/StatusPageSettings.jsx";
import TelegramSettings from "../components/TelegramSettings.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Settings() {
  const { user } = useAuth();

  return (
    <PageBackdrop>
      <PageHero
        icon="settings"
        title="Settings"
        subtitle="Pulsewatch tells you here when a monitor goes down or comes back up."
      />

      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:items-start">
          <SettingsGroup title="Alerts" tone="emerald">
            <EmailSettings email={user.email} />
            <TelegramSettings />
          </SettingsGroup>

          <SettingsGroup title="Account" tone="violet">
            <StatusPageSettings />
            <PasswordSettings />
          </SettingsGroup>
        </div>

        {/* Kept apart from the settings above, so it is not clicked by mistake. */}
        <div className="mt-8">
          <DeleteAccountCard />
        </div>
      </div>
    </PageBackdrop>
  );
}
