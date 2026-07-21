// ============================================================
// constants.ts — Centralized magic strings and values
// ============================================================

// --- Infrastructure ---
export const IPFS_GATEWAY_URL = "https://gateway.pinata.cloud/ipfs/";
export const PROVIDER_NAME = "pinata";

// --- LocalStorage Keys ---
export const STORAGE_KEY_BACKUP_HISTORY = "_MeshKit_BackupHistory";
export const STORAGE_KEY_ACTIVITY_LOGS = "_MeshKit_ActivityLogs";
export const STORAGE_KEY_METRICS = "_MeshKit_Metrics";

// --- Activity Types ---
export const ActivityType = {
  CREATE: "CREATE",
  BACKUP: "BACKUP",
  DELETE: "DELETE",
  RESTORE: "RESTORE",
  SHARE: "SHARE",
} as const;
export type ActivityType = typeof ActivityType[keyof typeof ActivityType];

// --- Metric Keys ---
export const MetricKey = {
  INVOICES_CREATED: "invoicesCreated",
  INVOICES_BACKED_UP: "invoicesBackedUp",
  SUCCESSFUL_RESTORES: "successfulRestores",
  FILES_UPLOADED: "filesUploaded",
  MESSAGES_SENT: "messagesSent",
} as const;
export type MetricKey = typeof MetricKey[keyof typeof MetricKey];

// --- Default Metrics Object ---
export const DEFAULT_METRICS = {
  [MetricKey.INVOICES_CREATED]: 0,
  [MetricKey.INVOICES_BACKED_UP]: 0,
  [MetricKey.SUCCESSFUL_RESTORES]: 0,
  [MetricKey.FILES_UPLOADED]: 0,
  [MetricKey.MESSAGES_SENT]: 0,
};

// --- File Name Sentinels ---
export const DEFAULT_FILE_NAME = "default";
export const RESTORED_INVOICE_DEFAULT = "restored_invoice";

// --- Routes ---
export const ROUTES = {
  HOME: "/home",
  MESHKIT: "/meshkit",
  ROOT: "/",
} as const;

// --- Connection Status ---
export const ConnectionStatus = {
  CONNECTED: "Connected",
  FAILED: "Failed",
  SUCCESS: "Success",
  ONLINE: "Online",
  OFFLINE: "Offline",
  PENDING: "Pending",
} as const;

// --- View Modes ---
export const ViewMode = {
  DASHBOARD: "dashboard",
  EDITOR: "editor",
} as const;
export type ViewMode = typeof ViewMode[keyof typeof ViewMode];

// --- Toast Config ---
export const TOAST_DURATION_LONG = 3000;
export const TOAST_DURATION_SHORT = 500;
export const TOAST_POSITION = "bottom";

// --- Limits / Magic Numbers ---
export const MAX_ACTIVITY_LOGS = 50;
export const MAX_FILENAME_LENGTH = 30;
export const CID_DISPLAY_LENGTH = 8;
export const MAX_ACTIVITY_DISPLAY = 15;

// --- Email ---
export const EMAIL_RECIPIENT = "jackdwell08@gmail.com";
export const EMAIL_BODY_DEFAULT = "PFA";
export const EMAIL_ATTACHMENT_NAME = "Invoice.html";

// --- Report ---
export const REPORT_FILENAME = "Decentralized_Storage_Report.txt";
export const REPORT_HEADER = "MESHKIT + IPFS DECENTRALIZED REPORT";
