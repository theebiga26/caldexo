export type AppView = 'landing' | 'login' | 'register' | 'forgot-password' | 'dashboard';

export type DashboardPage =
  | 'overview'
  | 'sources'
  | 'streams'
  | 'events'
  | 'anomalies'
  | 'rules'
  | 'reports'
  | 'users'
  | 'activity-logs'
  | 'settings';

export type SourceType =
  | 'PLC Controller'
  | 'Industrial Gateway'
  | 'SCADA Bridge'
  | 'Environmental Sensor'
  | 'Application Webhook';

export type SourceStatus = 'Active' | 'Maintenance' | 'Inactive';

export interface DataSource {
  id: string;
  name: string;
  description: string;
  type: SourceType;
  endpoint: string;
  location: string;
  status: SourceStatus;
  createdAt: string;
  lastEventAt: string;
}

export type StreamCategory =
  | 'Thermal'
  | 'Vibration'
  | 'Pressure'
  | 'Power Load'
  | 'Flow Rate'
  | 'API Throughput';

export type StreamStatus = 'Active' | 'Paused' | 'Error';

export interface DataStream {
  id: string;
  name: string;
  description: string;
  sourceId: string;
  category: StreamCategory;
  unit: string;
  intervalLabel: string;
  status: StreamStatus;
  createdAt: string;
}

export type EventCategory =
  | 'Telemetry Reading'
  | 'Threshold Breach'
  | 'System Heartbeat'
  | 'Calibration';

export interface RecordedEvent {
  id: string;
  sourceId: string;
  streamId: string;
  recordedAt: string;
  value: number;
  unit: string;
  category: EventCategory;
  flagged: boolean;
  notes: string;
}

export type AnomalySeverity = 'Critical' | 'Warning' | 'Advisory';
export type AnomalyReviewStatus =
  | 'Pending Review'
  | 'Under Investigation'
  | 'Reviewed'
  | 'Resolved'
  | 'Dismissed';

export interface AnomalyRecord {
  id: string;
  eventId: string;
  sourceId: string;
  streamId: string;
  ruleId: string;
  severity: AnomalySeverity;
  recordedValue: number;
  unit: string;
  expectedRange: string;
  reason: string;
  detectedAt: string;
  status: AnomalyReviewStatus;
  reviewedBy: string | null;
  resolutionNotes: string;
}

export interface ThresholdRule {
  id: string;
  name: string;
  description: string;
  sourceId: string;
  streamId: string;
  minThreshold: number;
  maxThreshold: number;
  severity: 'Warning' | 'Critical';
  enabled: boolean;
  triggerCount: number;
  updatedAt: string;
}

export type UserRole = 'Administrator' | 'Data Engineer' | 'Operations Lead' | 'Viewer';
export type UserStatus = 'Active' | 'Suspended' | 'Invited';

export interface PlatformUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  lastActiveAt: string;
}

export type ActivityCategory =
  | 'Source'
  | 'Stream'
  | 'Event'
  | 'Anomaly'
  | 'Rule'
  | 'User'
  | 'Settings'
  | 'Security';

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  category: ActivityCategory;
  description: string;
  timestamp: string;
}

export interface AppSettings {
  notifications: {
    criticalAnomalies: boolean;
    dailySummary: boolean;
    ruleChanges: boolean;
  };
  preferences: {
    defaultDateRange: '24h' | '7d' | '30d';
    rowsPerPage: 8 | 12 | 20;
    autoEvaluateRules: boolean;
  };
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'warning' | 'error' | 'info';
}
