import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityCategory,
  ActivityLog,
  AnomalyRecord,
  AnomalyReviewStatus,
  AppSettings,
  AppView,
  DashboardPage,
  DataSource,
  DataStream,
  EventCategory,
  PlatformUser,
  RecordedEvent,
  ThresholdRule,
  ToastMessage,
} from '../types';
import {
  INITIAL_ACTIVITY_LOGS,
  INITIAL_ANOMALIES,
  INITIAL_EVENTS,
  INITIAL_RULES,
  INITIAL_SETTINGS,
  INITIAL_SOURCES,
  INITIAL_STREAMS,
  INITIAL_USERS,
} from '../data/initialData';

const STORAGE_KEY = 'caldexo_platform_state_v1';

interface PersistedState {
  currentUser: PlatformUser | null;
  sources: DataSource[];
  streams: DataStream[];
  events: RecordedEvent[];
  anomalies: AnomalyRecord[];
  rules: ThresholdRule[];
  users: PlatformUser[];
  activityLogs: ActivityLog[];
  settings: AppSettings;
}

interface CaldexoContextValue extends PersistedState {
  appView: AppView;
  setAppView: (view: AppView) => void;
  dashboardPage: DashboardPage;
  setDashboardPage: (page: DashboardPage) => void;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  // Auth actions
  login: (email: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  demoLogin: () => void;
  register: (fullName: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;

  // Source CRUD
  addSource: (source: Omit<DataSource, 'id' | 'createdAt' | 'lastEventAt'>) => void;
  updateSource: (id: string, patch: Partial<DataSource>) => void;
  deleteSource: (id: string) => void;

  // Stream CRUD
  addStream: (stream: Omit<DataStream, 'id' | 'createdAt'>) => void;
  updateStream: (id: string, patch: Partial<DataStream>) => void;
  deleteStream: (id: string) => void;

  // Event & Anomaly actions
  recordEvent: (input: {
    sourceId: string;
    streamId: string;
    value: number;
    category: EventCategory;
    notes: string;
  }) => { flagged: boolean; anomalyId?: string };
  updateAnomalyStatus: (
    id: string,
    status: AnomalyReviewStatus,
    resolutionNotes: string
  ) => void;

  // Rule CRUD
  addRule: (rule: Omit<ThresholdRule, 'id' | 'triggerCount' | 'updatedAt'>) => void;
  updateRule: (id: string, patch: Partial<ThresholdRule>) => void;
  toggleRuleEnabled: (id: string) => void;
  deleteRule: (id: string) => void;

  // User CRUD
  addUser: (user: Omit<PlatformUser, 'id' | 'lastActiveAt'>) => void;
  updateUser: (id: string, patch: Partial<PlatformUser>) => void;
  deleteUser: (id: string) => void;

  // Settings & Profile
  updateCurrentUserProfile: (patch: { fullName: string; email: string; department: string }) => void;
  updateSettings: (settings: AppSettings) => void;
  resetDemoData: () => void;
}

const defaultPersistedState: PersistedState = {
  currentUser: null,
  sources: INITIAL_SOURCES,
  streams: INITIAL_STREAMS,
  events: INITIAL_EVENTS,
  anomalies: INITIAL_ANOMALIES,
  rules: INITIAL_RULES,
  users: INITIAL_USERS,
  activityLogs: INITIAL_ACTIVITY_LOGS,
  settings: INITIAL_SETTINGS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersistedState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      currentUser: parsed.currentUser ?? null,
      sources: parsed.sources?.length ? parsed.sources : INITIAL_SOURCES,
      streams: parsed.streams?.length ? parsed.streams : INITIAL_STREAMS,
      events: parsed.events?.length ? parsed.events : INITIAL_EVENTS,
      anomalies: parsed.anomalies ?? INITIAL_ANOMALIES,
      rules: parsed.rules ?? INITIAL_RULES,
      users: parsed.users?.length ? parsed.users : INITIAL_USERS,
      activityLogs: parsed.activityLogs ?? INITIAL_ACTIVITY_LOGS,
      settings: parsed.settings ?? INITIAL_SETTINGS,
    };
  } catch {
    return defaultPersistedState;
  }
}

const CaldexoContext = createContext<CaldexoContextValue | undefined>(undefined);

export function CaldexoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [appView, setAppView] = useState<AppView>(() =>
    loadInitialState().currentUser ? 'dashboard' : 'landing'
  );
  const [dashboardPage, setDashboardPage] = useState<DashboardPage>('overview');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const appendLog = (
    prevLogs: ActivityLog[],
    category: ActivityCategory,
    description: string,
    actor?: PlatformUser | null
  ): ActivityLog[] => {
    const user = actor ?? state.currentUser ?? state.users[0];
    const nextNum = 507 + prevLogs.length;
    const entry: ActivityLog = {
      id: `LOG-${nextNum}`,
      userId: user.id,
      userName: user.fullName,
      category,
      description,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...prevLogs];
  };

  const login = (email: string, password: string, _remember: boolean) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, error: 'Please enter both your work email and password.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const matched = state.users.find((u) => u.email.toLowerCase() === trimmedEmail);
    const activeUser: PlatformUser = matched ?? {
      id: `USR-${Date.now().toString().slice(-3)}`,
      fullName: trimmedEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email: trimmedEmail,
      role: 'Operations Lead',
      department: 'Operations Engineering',
      status: 'Active',
      lastActiveAt: new Date().toISOString(),
    };
    if (matched?.status === 'Suspended') {
      return { ok: false, error: 'This account has been suspended by an administrator.' };
    }
    setState((prev) => ({
      ...prev,
      currentUser: { ...activeUser, lastActiveAt: new Date().toISOString() },
      users: matched
        ? prev.users.map((u) =>
            u.id === matched.id ? { ...u, lastActiveAt: new Date().toISOString(), status: 'Active' } : u
          )
        : [activeUser, ...prev.users],
      activityLogs: appendLog(prev.activityLogs, 'Security', `Signed in to Caldexo console (${activeUser.email}).`, activeUser),
    }));
    setAppView('dashboard');
    setDashboardPage('overview');
    pushToast({ title: `Welcome back, ${activeUser.fullName}`, variant: 'success' });
    return { ok: true };
  };

  const demoLogin = () => {
    const demoUser = state.users[0] ?? INITIAL_USERS[0];
    setState((prev) => ({
      ...prev,
      currentUser: { ...demoUser, lastActiveAt: new Date().toISOString() },
      activityLogs: appendLog(prev.activityLogs, 'Security', `Signed in with Operations Lead workspace profile.`, demoUser),
    }));
    setAppView('dashboard');
    setDashboardPage('overview');
    pushToast({
      title: 'Signed in as Elena Rostova',
      description: 'Operations Lead · Industrial Telemetry Operations',
      variant: 'success',
    });
  };

  const register = (fullName: string, email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = fullName.trim();
    if (!trimmedName || !trimmedEmail || !password) {
      return { ok: false, error: 'All fields are required to create an account.' };
    }
    if (state.users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      return { ok: false, error: 'An account with this email address already exists.' };
    }
    const newUser: PlatformUser = {
      id: `USR-${String(state.users.length + 1).padStart(2, '0')}`,
      fullName: trimmedName,
      email: trimmedEmail,
      role: 'Data Engineer',
      department: 'Telemetry Engineering',
      status: 'Active',
      lastActiveAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      currentUser: newUser,
      users: [newUser, ...prev.users],
      activityLogs: appendLog(prev.activityLogs, 'User', `Registered new platform account for ${trimmedName}.`, newUser),
    }));
    setAppView('dashboard');
    setDashboardPage('overview');
    pushToast({ title: 'Account created', description: 'Your Caldexo workspace is ready.', variant: 'success' });
    return { ok: true };
  };

  const logout = () => {
    const current = state.currentUser;
    setState((prev) => ({
      ...prev,
      currentUser: null,
      activityLogs: current
        ? appendLog(prev.activityLogs, 'Security', `Signed out of Caldexo console.`, current)
        : prev.activityLogs,
    }));
    setAppView('landing');
    pushToast({ title: 'Signed out', description: 'Your session has ended cleanly.', variant: 'info' });
  };

  // Sources CRUD
  const addSource = (input: Omit<DataSource, 'id' | 'createdAt' | 'lastEventAt'>) => {
    const now = new Date().toISOString();
    const id = `SRC-${101 + state.sources.length + Math.floor(Math.random() * 20)}`;
    const newSource: DataSource = {
      ...input,
      id,
      createdAt: now,
      lastEventAt: now,
    };
    setState((prev) => ({
      ...prev,
      sources: [newSource, ...prev.sources],
      activityLogs: appendLog(prev.activityLogs, 'Source', `Registered data source ${id} (${input.name}).`),
    }));
    pushToast({ title: 'Data source registered', description: `${input.name} (${id})`, variant: 'success' });
  };

  const updateSource = (id: string, patch: Partial<DataSource>) => {
    setState((prev) => ({
      ...prev,
      sources: prev.sources.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      activityLogs: appendLog(prev.activityLogs, 'Source', `Updated configuration for source ${id}.`),
    }));
    pushToast({ title: 'Source updated', description: `Changes saved for ${id}.`, variant: 'success' });
  };

  const deleteSource = (id: string) => {
    const target = state.sources.find((s) => s.id === id);
    setState((prev) => ({
      ...prev,
      sources: prev.sources.filter((s) => s.id !== id),
      streams: prev.streams.filter((st) => st.sourceId !== id),
      activityLogs: appendLog(
        prev.activityLogs,
        'Source',
        `Removed data source ${id}${target ? ` (${target.name})` : ''} and dissociated linked streams.`
      ),
    }));
    pushToast({ title: 'Source deleted', description: target?.name ?? id, variant: 'warning' });
  };

  // Streams CRUD
  const addStream = (input: Omit<DataStream, 'id' | 'createdAt'>) => {
    const id = `STR-${201 + state.streams.length + Math.floor(Math.random() * 20)}`;
    const newStream: DataStream = {
      ...input,
      id,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      streams: [newStream, ...prev.streams],
      activityLogs: appendLog(prev.activityLogs, 'Stream', `Created stream ${id} (${input.name}) on ${input.sourceId}.`),
    }));
    pushToast({ title: 'Data stream created', description: `${input.name} (${id})`, variant: 'success' });
  };

  const updateStream = (id: string, patch: Partial<DataStream>) => {
    setState((prev) => ({
      ...prev,
      streams: prev.streams.map((st) => (st.id === id ? { ...st, ...patch } : st)),
      activityLogs: appendLog(prev.activityLogs, 'Stream', `Modified stream ${id} settings.`),
    }));
    pushToast({ title: 'Stream updated', description: `Saved changes to ${id}.`, variant: 'success' });
  };

  const deleteStream = (id: string) => {
    const target = state.streams.find((st) => st.id === id);
    setState((prev) => ({
      ...prev,
      streams: prev.streams.filter((st) => st.id !== id),
      activityLogs: appendLog(prev.activityLogs, 'Stream', `Deleted stream ${id}${target ? ` (${target.name})` : ''}.`),
    }));
    pushToast({ title: 'Stream removed', description: target?.name ?? id, variant: 'warning' });
  };

  // Events & Automatic Threshold Evaluation
  const recordEvent = (input: {
    sourceId: string;
    streamId: string;
    value: number;
    category: EventCategory;
    notes: string;
  }) => {
    const stream = state.streams.find((s) => s.id === input.streamId);
    const unit = stream?.unit ?? '';
    const now = new Date().toISOString();
    const eventId = `EVT-${9015 + state.events.length}`;

    const matchingRule = state.settings.preferences.autoEvaluateRules
      ? state.rules.find(
          (r) =>
            r.enabled &&
            r.streamId === input.streamId &&
            (input.value < r.minThreshold || input.value > r.maxThreshold)
        )
      : undefined;

    const flagged = Boolean(matchingRule);
    const newEvent: RecordedEvent = {
      id: eventId,
      sourceId: input.sourceId,
      streamId: input.streamId,
      recordedAt: now,
      value: input.value,
      unit,
      category: flagged ? 'Threshold Breach' : input.category,
      flagged,
      notes: input.notes || (flagged ? 'Automatic threshold breach detected.' : 'Manual reading recorded.'),
    };

    let createdAnomaly: AnomalyRecord | null = null;
    if (matchingRule) {
      const anomalyId = `ANM-${306 + state.anomalies.length}`;
      const breachType =
        input.value > matchingRule.maxThreshold
          ? `exceeded maximum threshold of ${matchingRule.maxThreshold} ${unit}`
          : `dropped below minimum threshold of ${matchingRule.minThreshold} ${unit}`;
      createdAnomaly = {
        id: anomalyId,
        eventId,
        sourceId: input.sourceId,
        streamId: input.streamId,
        ruleId: matchingRule.id,
        severity: matchingRule.severity,
        recordedValue: input.value,
        unit,
        expectedRange: `${matchingRule.minThreshold} – ${matchingRule.maxThreshold} ${unit}`,
        reason: `${stream?.name ?? input.streamId} ${breachType} (Rule ${matchingRule.id}).`,
        detectedAt: now,
        status: 'Pending Review',
        reviewedBy: null,
        resolutionNotes: '',
      };
    }

    setState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
      anomalies: createdAnomaly ? [createdAnomaly, ...prev.anomalies] : prev.anomalies,
      rules: matchingRule
        ? prev.rules.map((r) =>
            r.id === matchingRule.id ? { ...r, triggerCount: r.triggerCount + 1 } : r
          )
        : prev.rules,
      sources: prev.sources.map((s) =>
        s.id === input.sourceId ? { ...s, lastEventAt: now } : s
      ),
      activityLogs: appendLog(
        prev.activityLogs,
        createdAnomaly ? 'Anomaly' : 'Event',
        createdAnomaly
          ? `Recorded ${eventId} (${input.value} ${unit}) — triggered ${createdAnomaly.id} via ${matchingRule?.name}.`
          : `Recorded operational event ${eventId} (${input.value} ${unit}) on ${input.streamId}.`
      ),
    }));

    if (createdAnomaly) {
      pushToast({
        title: `Anomaly Flagged (${createdAnomaly.id})`,
        description: `${input.value} ${unit} breached ${matchingRule?.name}`,
        variant: 'error',
      });
    } else {
      pushToast({
        title: `Event Recorded (${eventId})`,
        description: `${input.value} ${unit} within nominal threshold`,
        variant: 'success',
      });
    }

    return { flagged, anomalyId: createdAnomaly?.id };
  };

  const updateAnomalyStatus = (
    id: string,
    status: AnomalyReviewStatus,
    resolutionNotes: string
  ) => {
    const reviewer = state.currentUser?.fullName ?? 'Operations Lead';
    setState((prev) => ({
      ...prev,
      anomalies: prev.anomalies.map((a) =>
        a.id === id ? { ...a, status, resolutionNotes, reviewedBy: reviewer } : a
      ),
      activityLogs: appendLog(
        prev.activityLogs,
        'Anomaly',
        `Updated anomaly ${id} status to ${status}.`
      ),
    }));
    pushToast({
      title: `Anomaly ${id} updated`,
      description: `Status changed to ${status}`,
      variant: 'success',
    });
  };

  // Rules CRUD
  const addRule = (input: Omit<ThresholdRule, 'id' | 'triggerCount' | 'updatedAt'>) => {
    const id = `RUL-${String(state.rules.length + 1).padStart(2, '0')}`;
    const newRule: ThresholdRule = {
      ...input,
      id,
      triggerCount: 0,
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      rules: [newRule, ...prev.rules],
      activityLogs: appendLog(prev.activityLogs, 'Rule', `Created threshold rule ${id} (${input.name}).`),
    }));
    pushToast({ title: 'Rule created', description: `${input.name} (${id})`, variant: 'success' });
  };

  const updateRule = (id: string, patch: Partial<ThresholdRule>) => {
    setState((prev) => ({
      ...prev,
      rules: prev.rules.map((r) =>
        r.id === id ? { ...r, ...patch, updatedAt: new Date().toISOString() } : r
      ),
      activityLogs: appendLog(prev.activityLogs, 'Rule', `Updated threshold rule ${id}.`),
    }));
    pushToast({ title: 'Rule updated', description: `Saved parameters for ${id}.`, variant: 'success' });
  };

  const toggleRuleEnabled = (id: string) => {
    const target = state.rules.find((r) => r.id === id);
    const nextEnabled = !target?.enabled;
    setState((prev) => ({
      ...prev,
      rules: prev.rules.map((r) =>
        r.id === id ? { ...r, enabled: nextEnabled, updatedAt: new Date().toISOString() } : r
      ),
      activityLogs: appendLog(
        prev.activityLogs,
        'Rule',
        `${nextEnabled ? 'Enabled' : 'Disabled'} threshold rule ${id} (${target?.name ?? ''}).`
      ),
    }));
    pushToast({
      title: `Rule ${nextEnabled ? 'enabled' : 'disabled'}`,
      description: target?.name ?? id,
      variant: 'info',
    });
  };

  const deleteRule = (id: string) => {
    const target = state.rules.find((r) => r.id === id);
    setState((prev) => ({
      ...prev,
      rules: prev.rules.filter((r) => r.id !== id),
      activityLogs: appendLog(prev.activityLogs, 'Rule', `Deleted rule ${id}${target ? ` (${target.name})` : ''}.`),
    }));
    pushToast({ title: 'Rule deleted', description: target?.name ?? id, variant: 'warning' });
  };

  // Users CRUD
  const addUser = (input: Omit<PlatformUser, 'id' | 'lastActiveAt'>) => {
    const id = `USR-${String(state.users.length + 1).padStart(2, '0')}`;
    const newUser: PlatformUser = {
      ...input,
      id,
      lastActiveAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      activityLogs: appendLog(prev.activityLogs, 'User', `Added user ${input.fullName} (${input.role}).`),
    }));
    pushToast({ title: 'User added', description: `${input.fullName} · ${input.role}`, variant: 'success' });
  };

  const updateUser = (id: string, patch: Partial<PlatformUser>) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === id ? { ...u, ...patch } : u)),
      currentUser: prev.currentUser?.id === id ? { ...prev.currentUser, ...patch } : prev.currentUser,
      activityLogs: appendLog(prev.activityLogs, 'User', `Updated user permissions/profile for ${id}.`),
    }));
    pushToast({ title: 'User updated', description: `Saved changes for ${id}.`, variant: 'success' });
  };

  const deleteUser = (id: string) => {
    if (state.currentUser?.id === id) {
      pushToast({ title: 'Action blocked', description: 'You cannot delete the currently signed-in account.', variant: 'error' });
      return;
    }
    const target = state.users.find((u) => u.id === id);
    setState((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== id),
      activityLogs: appendLog(prev.activityLogs, 'User', `Removed user ${id}${target ? ` (${target.fullName})` : ''}.`),
    }));
    pushToast({ title: 'User removed', description: target?.fullName ?? id, variant: 'warning' });
  };

  // Settings & Profile
  const updateCurrentUserProfile = (patch: { fullName: string; email: string; department: string }) => {
    if (!state.currentUser) return;
    const uid = state.currentUser.id;
    setState((prev) => ({
      ...prev,
      currentUser: prev.currentUser ? { ...prev.currentUser, ...patch } : null,
      users: prev.users.map((u) => (u.id === uid ? { ...u, ...patch } : u)),
      activityLogs: appendLog(prev.activityLogs, 'Settings', `Updated profile details for ${patch.fullName}.`),
    }));
    pushToast({ title: 'Profile updated', variant: 'success' });
  };

  const updateSettings = (settings: AppSettings) => {
    setState((prev) => ({
      ...prev,
      settings,
      activityLogs: appendLog(prev.activityLogs, 'Settings', 'Updated notification and application preferences.'),
    }));
    pushToast({ title: 'Preferences saved', variant: 'success' });
  };

  const resetDemoData = () => {
    setState((prev) => ({
      ...defaultPersistedState,
      currentUser: prev.currentUser,
    }));
    pushToast({
      title: 'Workspace reset',
      description: 'Restored default Caldexo industrial dataset.',
      variant: 'info',
    });
  };

  return (
    <CaldexoContext.Provider
      value={{
        ...state,
        appView,
        setAppView,
        dashboardPage,
        setDashboardPage,
        toasts,
        pushToast,
        dismissToast,
        login,
        demoLogin,
        register,
        logout,
        addSource,
        updateSource,
        deleteSource,
        addStream,
        updateStream,
        deleteStream,
        recordEvent,
        updateAnomalyStatus,
        addRule,
        updateRule,
        toggleRuleEnabled,
        deleteRule,
        addUser,
        updateUser,
        deleteUser,
        updateCurrentUserProfile,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </CaldexoContext.Provider>
  );
}

export function useCaldexo() {
  const ctx = useContext(CaldexoContext);
  if (!ctx) throw new Error('useCaldexo must be used within CaldexoProvider');
  return ctx;
}
