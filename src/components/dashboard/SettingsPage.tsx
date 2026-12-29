import React, { useState } from 'react';
import { useCaldexo } from '../../context/CaldexoContext';
import { ConfirmDialog } from '../ui/SharedUI';

export function SettingsPage() {
  const {
    currentUser,
    settings,
    updateCurrentUserProfile,
    updateSettings,
    resetDemoData,
    logout,
    pushToast,
  } = useCaldexo();

  // Profile fields
  const [fullName, setFullName] = useState(currentUser?.fullName ?? 'Elena Rostova');
  const [email, setEmail] = useState(currentUser?.email ?? 'elena.rostova@caldexo.net');
  const [department, setDepartment] = useState(
    currentUser?.department ?? 'Industrial Telemetry Operations'
  );
  const [profileError, setProfileError] = useState('');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Preferences state
  const [notifCritical, setNotifCritical] = useState(settings.notifications.criticalAnomalies);
  const [notifDaily, setNotifDaily] = useState(settings.notifications.dailySummary);
  const [notifRules, setNotifRules] = useState(settings.notifications.ruleChanges);
  const [defaultRange, setDefaultRange] = useState(settings.preferences.defaultDateRange);
  const [rowsPerPage, setRowsPerPage] = useState(settings.preferences.rowsPerPage);
  const [autoEval, setAutoEval] = useState(settings.preferences.autoEvaluateRules);

  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    if (!fullName.trim() || !email.trim()) {
      setProfileError('Full name and email address are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setProfileError('Enter a valid email address.');
      return;
    }
    updateCurrentUserProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      department: department.trim() || 'Operations',
    });
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all password fields.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    pushToast({
      title: 'Password updated',
      description: 'Your account credentials have been refreshed.',
      variant: 'success',
    });
  };

  const handlePreferencesSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      notifications: {
        criticalAnomalies: notifCritical,
        dailySummary: notifDaily,
        ruleChanges: notifRules,
      },
      preferences: {
        defaultDateRange: defaultRange,
        rowsPerPage,
        autoEvaluateRules: autoEval,
      },
    });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 space-y-6">
        {/* User Profile Settings */}
        <section className="bg-white border border-[#DDE5EE] rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            User Profile &amp; Account Information
          </h2>
          <p className="mt-1 text-xs text-[#526075]">
            Role: <span className="font-medium text-[#172B4D]">{currentUser?.role ?? 'Operations Lead'}</span> ·
            Account ID: <span className="font-mono">{currentUser?.id ?? 'USR-01'}</span>
          </p>

          <form onSubmit={handleProfileSave} className="mt-5 space-y-4" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-name" className="block text-xs font-medium text-[#172B4D] mb-1">
                  Full Name
                </label>
                <input
                  id="set-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                />
              </div>
              <div>
                <label htmlFor="set-email" className="block text-xs font-medium text-[#172B4D] mb-1">
                  Email Address
                </label>
                <input
                  id="set-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="set-dept" className="block text-xs font-medium text-[#172B4D] mb-1">
                Department
              </label>
              <input
                id="set-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>

            {profileError && (
              <p role="alert" className="text-xs font-medium text-[#DC2626]">
                {profileError}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Password Update Interface */}
        <section className="bg-white border border-[#DDE5EE] rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Password Update
          </h2>
          <p className="mt-1 text-xs text-[#526075]">
            Update your console sign-in password periodically to maintain access security.
          </p>

          <form onSubmit={handlePasswordSave} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="pw-current" className="block text-xs font-medium text-[#172B4D] mb-1">
                Current Password
              </label>
              <input
                id="pw-current"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pw-new" className="block text-xs font-medium text-[#172B4D] mb-1">
                  New Password
                </label>
                <input
                  id="pw-new"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                />
              </div>
              <div>
                <label htmlFor="pw-confirm" className="block text-xs font-medium text-[#172B4D] mb-1">
                  Confirm New Password
                </label>
                <input
                  id="pw-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                />
              </div>
            </div>

            {passwordError && (
              <p role="alert" className="text-xs font-medium text-[#DC2626]">
                {passwordError}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-[#102A43] border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] cursor-pointer"
              >
                Update Password
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Right Column: Notifications, App Preferences, Account Management */}
      <div className="lg:col-span-5 space-y-6">
        <form
          onSubmit={handlePreferencesSave}
          className="bg-white border border-[#DDE5EE] rounded-lg p-6 space-y-6"
        >
          <div>
            <h2 className="font-display text-base font-semibold text-[#102A43]">
              Notification Preferences
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifCritical}
                  onChange={(e) => setNotifCritical(e.target.checked)}
                  className="mt-0.5 rounded border-[#DDE5EE] text-[#087E8B]"
                />
                <span>
                  <span className="block font-medium text-[#172B4D]">Critical Anomaly Alerts</span>
                  <span className="block text-xs text-[#526075]">
                    Surface immediate notifications when readings exceed critical limits.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifDaily}
                  onChange={(e) => setNotifDaily(e.target.checked)}
                  className="mt-0.5 rounded border-[#DDE5EE] text-[#087E8B]"
                />
                <span>
                  <span className="block font-medium text-[#172B4D]">Daily Operational Digest</span>
                  <span className="block text-xs text-[#526075]">
                    Receive a daily summary of recorded events and reviewed anomalies.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifRules}
                  onChange={(e) => setNotifRules(e.target.checked)}
                  className="mt-0.5 rounded border-[#DDE5EE] text-[#087E8B]"
                />
                <span>
                  <span className="block font-medium text-[#172B4D]">Rule Modification Notices</span>
                  <span className="block text-xs text-[#526075]">
                    Log alerts when threshold rules are enabled, disabled, or edited.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="pt-5 border-t border-[#DDE5EE]">
            <h2 className="font-display text-base font-semibold text-[#102A43]">
              Application Preferences
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="pref-range" className="block text-xs font-medium text-[#172B4D] mb-1">
                  Default Report Window
                </label>
                <select
                  id="pref-range"
                  value={defaultRange}
                  onChange={(e) => setDefaultRange(e.target.value as '24h' | '7d' | '30d')}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
                >
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </select>
              </div>
              <div>
                <label htmlFor="pref-rows" className="block text-xs font-medium text-[#172B4D] mb-1">
                  Table Rows Per Page
                </label>
                <select
                  id="pref-rows"
                  value={rowsPerPage}
                  onChange={(e) => setRowsPerPage(Number(e.target.value) as 8 | 12 | 20)}
                  className="w-full px-3 py-2 text-sm border border-[#DDE5EE] rounded-md bg-white focus:outline-none focus:border-[#087E8B]"
                >
                  <option value={8}>8 rows</option>
                  <option value={12}>12 rows</option>
                  <option value={20}>20 rows</option>
                </select>
              </div>
              <label className="flex items-start gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoEval}
                  onChange={(e) => setAutoEval(e.target.checked)}
                  className="mt-0.5 rounded border-[#DDE5EE] text-[#087E8B]"
                />
                <span>
                  <span className="block font-medium text-[#172B4D]">
                    Auto-evaluate rules on new readings
                  </span>
                  <span className="block text-xs text-[#526075]">
                    Automatically flag anomalies when recorded values breach min/max thresholds.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </form>

        {/* Account Management */}
        <section className="bg-white border border-[#DDE5EE] rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[#102A43]">
            Account &amp; Workspace Management
          </h2>
          <p className="text-xs text-[#526075] leading-relaxed">
            Restore initial sample records for sources, streams, events, and anomaly rules, or
            end your current workspace session.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="px-4 py-2 text-xs font-medium text-[#172B4D] border border-[#DDE5EE] rounded-md hover:bg-[#F4F7FA] cursor-pointer"
            >
              Restore Default Sample Data
            </button>
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 text-xs font-medium text-[#DC2626] border border-[#DC2626]/30 rounded-md hover:bg-[#DC2626]/5 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={resetConfirmOpen}
        title="Restore Default Workspace Data"
        message="This will reset sources, streams, recorded events, anomalies, and threshold rules back to the initial demonstration dataset."
        confirmLabel="Restore Data"
        onConfirm={() => {
          resetDemoData();
          setResetConfirmOpen(false);
        }}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
