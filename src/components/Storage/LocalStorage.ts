import { Preferences } from "@capacitor/preferences";
import {
  STORAGE_KEY_BACKUP_HISTORY,
  STORAGE_KEY_ACTIVITY_LOGS,
  STORAGE_KEY_METRICS,
  ActivityType,
  DEFAULT_METRICS,
  MAX_ACTIVITY_LOGS,
} from "../../constants";

export interface BackupRecord {
  cid: string;
  timestamp: string;
  name: string;
}

export interface ActivityLog {
  id: string;
  type: ActivityType;
  description: string;
  timestamp: string;
  cid?: string;
}

export type AppMetrics = typeof DEFAULT_METRICS;

export class File {
  created: string;
  modified: string;
  name: string;
  content: string;
  billType: number;
  backedUp?: boolean;
  cid?: string;
  lastBackupAt?: string;

  constructor(
    created: string,
    modified: string,
    content: string,
    name: string,
    billType: number,
    backedUp?: boolean,
    cid?: string,
    lastBackupAt?: string
  ) {
    this.created = created;
    this.modified = modified;
    this.content = content;
    this.name = name;
    this.billType = billType;
    this.backedUp = backedUp;
    this.cid = cid;
    this.lastBackupAt = lastBackupAt;
  }
}

export class Local {
  _saveFile = async (file: File) => {
    let data = {
      created: file.created,
      modified: file.modified,
      content: file.content,
      name: file.name,
      billType: file.billType,
      backedUp: file.backedUp,
      cid: file.cid,
      lastBackupAt: file.lastBackupAt,
    };
    await Preferences.set({
      key: file.name,
      value: JSON.stringify(data),
    });
  };

  _getFile = async (name: string) => {
    const rawData = await Preferences.get({ key: name });
    return JSON.parse(rawData.value);
  };

  _getAllFiles = async () => {
    let arr = {};
    const { keys } = await Preferences.keys();
    for (let i = 0; i < keys.length; i++) {
      let fname = keys[i];
      if (fname === STORAGE_KEY_BACKUP_HISTORY || fname === STORAGE_KEY_ACTIVITY_LOGS || fname === STORAGE_KEY_METRICS) continue;
      const data = await this._getFile(fname);
      arr[fname] = {
        modified: (data as any).modified,
        backedUp: (data as any).backedUp,
        cid: (data as any).cid,
        lastBackupAt: (data as any).lastBackupAt,
      };
    }
    return arr;
  };

  _deleteFile = async (name: string) => {
    await Preferences.remove({ key: name });
  };

  _checkKey = async (key: string) => {
    const { keys } = await Preferences.keys();
    if (keys.includes(key, 0)) {
      return true;
    } else {
      return false;
    }
  };

  _getBackupHistory = async (): Promise<BackupRecord[]> => {
    const rawData = await Preferences.get({ key: STORAGE_KEY_BACKUP_HISTORY });
    if (rawData.value) {
      return JSON.parse(rawData.value);
    }
    return [];
  };

  _addBackupHistory = async (record: BackupRecord) => {
    const history = await this._getBackupHistory();
    history.push(record);
    await Preferences.set({
      key: STORAGE_KEY_BACKUP_HISTORY,
      value: JSON.stringify(history)
    });
  };

  _getMetrics = async (): Promise<AppMetrics> => {
    const raw = await Preferences.get({ key: STORAGE_KEY_METRICS });
    if (raw.value) return JSON.parse(raw.value);
    return { ...DEFAULT_METRICS };
  };

  _incrementMetric = async (metric: keyof AppMetrics) => {
    const m = await this._getMetrics();
    m[metric]++;
    await Preferences.set({ key: STORAGE_KEY_METRICS, value: JSON.stringify(m) });
  };

  _getActivityLogs = async (): Promise<ActivityLog[]> => {
    const raw = await Preferences.get({ key: STORAGE_KEY_ACTIVITY_LOGS });
    if (raw.value) return JSON.parse(raw.value);
    return [];
  };

  _logActivity = async (log: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const logs = await this._getActivityLogs();
    logs.push({
      ...log,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString()
    });
    if (logs.length > MAX_ACTIVITY_LOGS) logs.shift();
    await Preferences.set({ key: STORAGE_KEY_ACTIVITY_LOGS, value: JSON.stringify(logs) });
  };
}
