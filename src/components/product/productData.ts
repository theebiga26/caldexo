export type PreviewSourceStatus = 'Active' | 'Maintenance' | 'Inactive';

export interface PreviewSourceItem {
  id: string;
  name: string;
  type: string;
  facilityTag: string;
  streamCount: number;
  status: PreviewSourceStatus;
  lastUpdated: string;
}

export interface PreviewEventItem {
  id: string;
  timestamp: string;
  sourceRef: string;
  streamName: string;
  category: string;
  value: string;
  unit: string;
  state: 'Normal' | 'Flagged';
}

export interface PreviewAnomalyItem {
  id: string;
  streamName: string;
  sourceRef: string;
  timestamp: string;
  expectedRange: string;
  recordedValue: string;
  severity: 'Critical' | 'Warning';
  ruleName: string;
  reviewed: boolean;
}

export const PREVIEW_SOURCES: PreviewSourceItem[] = [
  {
    id: 'SRC-101',
    name: 'PLC Gateway · Line A',
    type: 'Industrial Controller',
    facilityTag: 'Plant-North-01',
    streamCount: 6,
    status: 'Active',
    lastUpdated: '2026-04-02 09:42:10',
  },
  {
    id: 'SRC-104',
    name: 'Thermal Sensor Array',
    type: 'Hardware Sensor Cluster',
    facilityTag: 'Kiln-Bay-03',
    streamCount: 4,
    status: 'Active',
    lastUpdated: '2026-04-02 09:41:55',
  },
  {
    id: 'SRC-109',
    name: 'Substation Meter · B2',
    type: 'Power Telemetry Unit',
    facilityTag: 'Utility-Grid-B',
    streamCount: 3,
    status: 'Maintenance',
    lastUpdated: '2026-04-02 08:15:00',
  },
  {
    id: 'SRC-112',
    name: 'ERP Dispatch API Collector',
    type: 'Application Endpoint',
    facilityTag: 'IT-Core-West',
    streamCount: 5,
    status: 'Inactive',
    lastUpdated: '2026-04-01 18:30:12',
  },
];

export const PREVIEW_EVENTS: PreviewEventItem[] = [
  {
    id: 'EVT-9041',
    timestamp: '09:42:10',
    sourceRef: 'Thermal Sensor Array',
    streamName: 'Bearing Housing Temp',
    category: 'Thermal',
    value: '96.4',
    unit: '°C',
    state: 'Flagged',
  },
  {
    id: 'EVT-9040',
    timestamp: '09:41:48',
    sourceRef: 'PLC Gateway · Line A',
    streamName: 'Spindle Vibration RMS',
    category: 'Mechanical',
    value: '6.8',
    unit: 'mm/s',
    state: 'Flagged',
  },
  {
    id: 'EVT-9039',
    timestamp: '09:41:20',
    sourceRef: 'Substation Meter · B2',
    streamName: 'Feeder Active Load',
    category: 'Electrical',
    value: '412.5',
    unit: 'kW',
    state: 'Normal',
  },
  {
    id: 'EVT-9038',
    timestamp: '09:40:55',
    sourceRef: 'PLC Gateway · Line A',
    streamName: 'Hydraulic Manifold Pressure',
    category: 'Pressure',
    value: '148.2',
    unit: 'bar',
    state: 'Normal',
  },
  {
    id: 'EVT-9037',
    timestamp: '09:40:12',
    sourceRef: 'Thermal Sensor Array',
    streamName: 'Coolant Loop Flow',
    category: 'Flow',
    value: '34.6',
    unit: 'L/min',
    state: 'Normal',
  },
];

export const PREVIEW_ANOMALIES: PreviewAnomalyItem[] = [
  {
    id: 'ANM-412',
    streamName: 'Bearing Housing Temp',
    sourceRef: 'Thermal Sensor Array',
    timestamp: '09:42:10',
    expectedRange: '40.0 – 85.0 °C',
    recordedValue: '96.4 °C',
    severity: 'Critical',
    ruleName: 'Upper Thermal Guardband',
    reviewed: false,
  },
  {
    id: 'ANM-411',
    streamName: 'Spindle Vibration RMS',
    sourceRef: 'PLC Gateway · Line A',
    timestamp: '09:41:48',
    expectedRange: '0.5 – 4.5 mm/s',
    recordedValue: '6.8 mm/s',
    severity: 'Warning',
    ruleName: 'Vibration Threshold Band',
    reviewed: false,
  },
  {
    id: 'ANM-408',
    streamName: 'Coolant Loop Flow',
    sourceRef: 'Thermal Sensor Array',
    timestamp: '08:55:04',
    expectedRange: '28.0 – 45.0 L/min',
    recordedValue: '24.1 L/min',
    severity: 'Warning',
    ruleName: 'Minimum Coolant Flow Rule',
    reviewed: true,
  },
];

export interface CoreModuleItem {
  number: string;
  eyebrow: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
}

export const CORE_MODULES: CoreModuleItem[] = [
  {
    number: '01',
    eyebrow: 'Registry & Metadata',
    title: 'Data Source Management',
    badge: 'IMPLEMENTED IN MVP',
    description:
      'Register devices, applications, and industrial systems; maintain descriptions, configuration details, facility tags, and Active / Maintenance / Inactive statuses.',
    highlights: ['Facility & environment tagging', 'Lifecycle status tracking', 'Centralized source metadata'],
  },
  {
    number: '02',
    eyebrow: 'Telemetry Schema',
    title: 'Stream Management',
    badge: 'IMPLEMENTED IN MVP',
    description:
      'Create and organize measurement streams linked to registered sources with categories, standardized units (°C, mm/s, kW, bar, L/min), sampling interval metadata, and pause/inspect controls.',
    highlights: ['Standardized physical units', 'Sampling interval metadata', 'Pause & inspect controls'],
  },
  {
    number: '03',
    eyebrow: 'Operational Log',
    title: 'Event Management',
    badge: 'IMPLEMENTED IN MVP',
    description:
      'Maintain operational event records with timestamps, recorded values, categories, and source references; supports monospace tabular display, instant search, date-window filtering, and payload inspection.',
    highlights: ['Monospace tabular numerals', 'Instant search & date filters', 'Structured payload inspection'],
  },
  {
    number: '04',
    eyebrow: 'Threshold Guard',
    title: 'Anomaly Classification',
    badge: 'IMPLEMENTED IN MVP',
    description:
      'Configure min/max threshold rules to identify unusual recorded values; expected range vs. recorded value comparison, explicit Critical and Warning flags, and Mark as Reviewed resolution audit trail.',
    highlights: ['Min/max guardband rules', 'Critical & Warning severity', 'Mark as Reviewed audit trail'],
  },
  {
    number: '05',
    eyebrow: 'Historical Insights',
    title: 'Analytics & Reporting',
    badge: 'IMPLEMENTED IN MVP',
    description:
      'Display registered source counts, event activity summaries, flagged-record summaries, source-level reliability views, and CSV report export.',
    highlights: ['Source & event summaries', 'Source-level reliability views', 'Audit-ready CSV export'],
  },
];

export interface WorkflowStepItem {
  step: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStepItem[] = [
  {
    step: '01',
    title: 'Register Data Sources',
    description: 'Add devices, applications, and industrial source metadata.',
  },
  {
    step: '02',
    title: 'Organize Data Streams',
    description: 'Define stream categories, units, descriptions, and source links.',
  },
  {
    step: '03',
    title: 'Maintain Event Records',
    description: 'Record timestamps, values, categories, and source references.',
  },
  {
    step: '04',
    title: 'Classify Unusual Values',
    description: 'Apply configurable threshold rules to flag anomalies for review.',
  },
  {
    step: '05',
    title: 'Review Reports',
    description: 'Examine flagged records, resolution logs, and historical activity.',
  },
];

export interface ArchitectureLayerItem {
  layer: string;
  status: 'Implemented' | 'Proposed Showcase';
  stack: string;
  description: string;
  capabilities: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayerItem[] = [
  {
    layer: 'Presentation Layer',
    status: 'Implemented',
    stack: 'Responsive Web Frontend',
    description:
      'Responsive web frontend for source registries, stream management, event log filtering, anomaly review queues, and dashboards.',
    capabilities: ['Source & stream registries', 'Event log search & inspection', 'Anomaly review queues'],
  },
  {
    layer: 'Application Layer',
    status: 'Implemented',
    stack: 'PHP / Laravel Backend',
    description:
      'PHP / Laravel backend handling CRUD workflows, configurable threshold rule evaluation, validation, and role-based access control.',
    capabilities: ['CRUD workflows & validation', 'Threshold rule evaluation', 'Role-based access control'],
  },
  {
    layer: 'Data Layer',
    status: 'Implemented',
    stack: 'Structured SQL Database',
    description:
      'Structured SQL database storing source registries, stream metadata, event readings, threshold rules, anomaly statuses, and activity histories.',
    capabilities: ['Relational source-to-stream schema', 'Event readings & rule definitions', 'Anomaly & activity histories'],
  },
  {
    layer: 'Future Accelerated Layer',
    status: 'Proposed Showcase',
    stack: 'GPU & Inference Extension Concept',
    description:
      'Conceptual separation showing how GPU-accelerated data processing and AI inference serving could sit alongside the core Laravel/SQL application in future releases without disrupting structured operational workflows.',
    capabilities: ['Decoupled batch & inference tier', 'Non-disruptive to Laravel/SQL core', 'Evaluated for future releases'],
  },
];

export interface NvidiaShowcaseItem {
  name: string;
  badge: 'PROPOSED';
  domain: string;
  description: string;
}

export const NVIDIA_SHOWCASE_ITEMS: NvidiaShowcaseItem[] = [
  {
    name: 'NVIDIA RAPIDS cuDF',
    badge: 'PROPOSED',
    domain: 'DataFrame Processing Concept',
    description:
      'GPU-accelerated DataFrame processing concept for accelerating large-scale historical event aggregation and telemetry normalization.',
  },
  {
    name: 'NVIDIA CUDA',
    badge: 'PROPOSED',
    domain: 'Parallel Computing Foundation',
    description:
      'GPU-accelerated parallel computing foundation to evaluate high-throughput batch processing of industrial sensor readings.',
  },
  {
    name: 'NVIDIA Triton',
    badge: 'PROPOSED',
    domain: 'Inference Serving Architecture',
    description:
      'AI model deployment and inference serving architecture for evaluating future statistical or ML-based anomaly detection models.',
  },
  {
    name: 'NVIDIA DeepStream',
    badge: 'PROPOSED',
    domain: 'Visual Analytics Extension',
    description:
      'Streaming video analytics toolkit showcased as a potential future extension for pairing visual facility inspection with telemetry event logs.',
  },
];

export interface GovernanceItem {
  title: string;
  description: string;
  tag: string;
}

export const GOVERNANCE_ITEMS: GovernanceItem[] = [
  {
    title: 'Role-Based Access Control (RBAC)',
    tag: 'Access Governance',
    description:
      'Managed user permissions controlling source, stream, and rule configurations.',
  },
  {
    title: 'Auditable Activity Logs',
    tag: 'Resolution Trail',
    description:
      'Administrative action histories and anomaly review/resolution trails with timestamps and owner notes.',
  },
  {
    title: 'Structured Source-to-Rule Traceability',
    tag: 'Lineage',
    description:
      'Every flagged anomaly links back to its recorded value, unit, timestamp, source system, and triggering threshold rule.',
  },
  {
    title: 'Data Validation & Consistency',
    tag: 'Schema Integrity',
    description:
      'Standardized measurement units and structured SQL relationships ensuring reliable historical reporting.',
  },
];

export interface RoadmapMilestoneItem {
  number: string;
  title: string;
  badge: 'PLANNED';
  description: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestoneItem[] = [
  {
    number: '01',
    title: 'Core Laravel & SQL Foundation',
    badge: 'PLANNED',
    description:
      'Finalize relational schemas, authentication, RBAC permissions, and CRUD workflows for sources, streams, and event records.',
  },
  {
    number: '02',
    title: 'Configurable Threshold Engine Expansion',
    badge: 'PLANNED',
    description:
      'Expand rule evaluation conditions, warning/critical guardbands, and structured review status transitions.',
  },
  {
    number: '03',
    title: 'Historical Reporting & CSV Exports',
    badge: 'PLANNED',
    description:
      'Deliver filterable activity summaries, source-level reliability views, and audit-ready CSV export workflows.',
  },
  {
    number: '04',
    title: 'Ingestion & Connector Feasibility',
    badge: 'PLANNED',
    description:
      'Evaluate structured API/webhook connectors and batch ingestion patterns for industrial gateways outside the initial MVP scope.',
  },
  {
    number: '05',
    title: 'NVIDIA RAPIDS & CUDA Assessment',
    badge: 'PLANNED',
    description:
      'Technical feasibility study for GPU-accelerated historical telemetry processing and high-volume DataFrame analytics.',
  },
  {
    number: '06',
    title: 'AI Anomaly Inference Exploration',
    badge: 'PLANNED',
    description:
      'Evaluate NVIDIA Triton and DeepStream integration architectures for optional ML-based anomaly detection and visual inspection workflows.',
  },
];

export type UseCaseCategory = 'Plant & Edge' | 'Telemetry & IT';

export interface UseCaseItem {
  id: string;
  title: string;
  category: UseCaseCategory;
  summary: string;
  sampleStreams: string;
}

export const INDUSTRY_USE_CASES: UseCaseItem[] = [
  {
    id: 'UC-01',
    title: 'Manufacturing Operations',
    category: 'Plant & Edge',
    summary:
      'Track assembly line controllers, spindle vibration, and thermal sensor arrays with clear min/max threshold guardbands.',
    sampleStreams: 'Spindle RMS (mm/s), Bearing Temp (°C), Cycle Pressure (bar)',
  },
  {
    id: 'UC-02',
    title: 'Smart Infrastructure',
    category: 'Plant & Edge',
    summary:
      'Organize utility substation meters, HVAC loops, and facility telemetry into structured, auditable source registries.',
    sampleStreams: 'Feeder Load (kW), Chiller Flow (L/min), Zone Temp (°C)',
  },
  {
    id: 'UC-03',
    title: 'Industrial IoT',
    category: 'Plant & Edge',
    summary:
      'Maintain centralized registries for distributed field gateways and sensor clusters with lifecycle status tracking.',
    sampleStreams: 'Gateway Heartbeat, Manifold Pressure (bar), Ambient Temp (°C)',
  },
  {
    id: 'UC-04',
    title: 'Application & API Operations',
    category: 'Telemetry & IT',
    summary:
      'Log structured application events, dispatch endpoints, and service health records alongside operational review workflows.',
    sampleStreams: 'Queue Depth, Response Latency, Error Event Records',
  },
  {
    id: 'UC-05',
    title: 'Environmental Monitoring',
    category: 'Telemetry & IT',
    summary:
      'Standardize temperature, pressure, and flow readings across cleanrooms, storage bays, and compliance zones.',
    sampleStreams: 'Cleanroom Temp (°C), Differential Pressure (bar), Airflow (L/min)',
  },
  {
    id: 'UC-06',
    title: 'IT Infrastructure',
    category: 'Telemetry & IT',
    summary:
      'Centralize server room power draw, rack thermal metrics, and administrative action histories in one operational log.',
    sampleStreams: 'Rack Power (kW), Intake Temp (°C), Cooling Flow (L/min)',
  },
];
