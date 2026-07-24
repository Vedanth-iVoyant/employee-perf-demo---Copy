import { useId, useState } from "react";
import type { FormEvent } from "react";
import "./Settings.css";

export function Settings() {
  const [displayName, setDisplayName] = useState("Demo Admin");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [saved, setSaved] = useState(false);
  const nameId = useId();
  const densityId = useId();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Settings</h1>
        <p className="page-subtitle">Preferences for this workspace.</p>
      </header>

      <section className="panel settings-panel">
        <form onSubmit={handleSubmit}>
          <div className="settings-field">
            <label htmlFor={nameId}>Display name</label>
            <input
              id={nameId}
              type="text"
              value={displayName}
              onChange={(event) => {
                setDisplayName(event.target.value);
                setSaved(false);
              }}
            />
          </div>

          <div className="settings-field settings-checkbox">
            <input
              id="email-notifications"
              type="checkbox"
              checked={emailNotifications}
              onChange={(event) => {
                setEmailNotifications(event.target.checked);
                setSaved(false);
              }}
            />
            <label htmlFor="email-notifications">Email notifications</label>
          </div>

          <div className="settings-field">
            <label htmlFor={densityId}>Table density</label>
            <select
              id={densityId}
              value={density}
              onChange={(event) => {
                setDensity(event.target.value as "comfortable" | "compact");
                setSaved(false);
              }}
            >
              <option value="comfortable">Comfortable</option>
              <option value="compact">Compact</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary settings-save">
            Save settings
          </button>
          {saved ? (
            <p className="settings-saved" role="status">
              Settings saved.
            </p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
