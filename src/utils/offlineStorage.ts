import { OfflineQueuedReport, Report, ReportDraft } from '../types';

const QUEUE_STORAGE_KEY = 'civicpulse_offline_queue_v1';
const DRAFT_STORAGE_KEY = 'civicpulse_report_draft_v1';
const CACHED_REPORTS_KEY = 'civicpulse_cached_reports_v1';
const SIMULATE_OFFLINE_KEY = 'civicpulse_simulate_offline_mode';

// In-memory fallback if storage is restricted
let inMemoryQueue: OfflineQueuedReport[] = [];
let inMemoryDraft: ReportDraft | null = null;
let inMemoryReports: Report[] = [];

// Generate client-side unique ID and offline tracking code
export const generateOfflineTrackingCode = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let random = '';
  for (let i = 0; i < 4; i++) {
    random += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `OFF-${random}`;
};

export const generateOfflineId = (): string => {
  return `off_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * OFFLINE QUEUE MANAGEMENT
 */
export const getOfflineQueue = (): OfflineQueuedReport[] => {
  try {
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    if (!raw) return inMemoryQueue;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Failed to read offline queue from localStorage, using memory:', err);
    return inMemoryQueue;
  }
};

export const saveOfflineQueue = (queue: OfflineQueuedReport[]): void => {
  inMemoryQueue = queue;
  try {
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
  } catch (err) {
    console.warn('Failed to persist offline queue to localStorage (quota or disabled):', err);
    // If quota exceeded due to large photos, try saving without base64 strings in payload
    try {
      const lightweightQueue = queue.map((item) => ({
        ...item,
        payload: {
          ...item.payload,
          photoBase64: item.payload.photoBase64 ? '[base64_cached]' : undefined,
        },
      }));
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(lightweightQueue));
    } catch (fallbackErr) {
      console.warn('Fallback queue save failed:', fallbackErr);
    }
  }
};

export const enqueueOfflineReport = (
  payload: OfflineQueuedReport['payload'],
  customTrackingCode?: string
): OfflineQueuedReport => {
  const currentQueue = getOfflineQueue();
  const newItem: OfflineQueuedReport = {
    id: generateOfflineId(),
    clientTrackingCode: customTrackingCode || generateOfflineTrackingCode(),
    payload,
    capturedAt: new Date().toISOString(),
    syncStatus: 'queued',
    syncAttempts: 0,
  };

  const updatedQueue = [newItem, ...currentQueue.filter((q) => q.id !== newItem.id)];
  saveOfflineQueue(updatedQueue);
  return newItem;
};

export const updateQueuedReport = (
  id: string,
  updates: Partial<OfflineQueuedReport>
): OfflineQueuedReport | null => {
  const currentQueue = getOfflineQueue();
  let updatedItem: OfflineQueuedReport | null = null;
  const newQueue = currentQueue.map((item) => {
    if (item.id === id) {
      updatedItem = { ...item, ...updates };
      return updatedItem;
    }
    return item;
  });
  saveOfflineQueue(newQueue);
  return updatedItem;
};

export const removeQueuedReport = (id: string): void => {
  const currentQueue = getOfflineQueue();
  const newQueue = currentQueue.filter((item) => item.id !== id);
  saveOfflineQueue(newQueue);
};

export const clearSyncedReportsFromQueue = (): void => {
  const currentQueue = getOfflineQueue();
  const newQueue = currentQueue.filter((item) => item.syncStatus !== 'synced');
  saveOfflineQueue(newQueue);
};

/**
 * AUTO-SAVING REPORT DRAFTS
 */
export const getSavedDraft = (): ReportDraft | null => {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return inMemoryDraft;
    return JSON.parse(raw);
  } catch (err) {
    return inMemoryDraft;
  }
};

export const saveReportDraft = (draft: Partial<ReportDraft>): ReportDraft => {
  const existing = getSavedDraft();
  const fullDraft: ReportDraft = {
    id: existing?.id || generateOfflineId(),
    title: draft.title || existing?.title || '',
    description: draft.description || existing?.description || '',
    category: draft.category || existing?.category || 'pothole',
    photoUrl: draft.photoUrl || existing?.photoUrl || '',
    photoBase64: draft.photoBase64 || existing?.photoBase64 || '',
    selectedState: draft.selectedState || existing?.selectedState || 'Karnataka',
    selectedCityName: draft.selectedCityName || existing?.selectedCityName || 'Bengaluru',
    location: draft.location ||
      existing?.location || {
        lat: 12.9716,
        lng: 77.5946,
        address: 'Outer Ring Road, Near Tech Park Junction',
        neighborhood: 'BBMP Municipal Corporation',
        landmark: 'Main Road Corridor',
      },
    reporterName: draft.reporterName ?? existing?.reporterName ?? '',
    reporterEmail: draft.reporterEmail ?? existing?.reporterEmail ?? '',
    reporterPhone: draft.reporterPhone ?? existing?.reporterPhone ?? '',
    isAnonymous: draft.isAnonymous ?? existing?.isAnonymous ?? false,
    step: draft.step || existing?.step || 1,
    updatedAt: new Date().toISOString(),
  };

  inMemoryDraft = fullDraft;
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(fullDraft));
  } catch (err) {
    console.warn('Could not save draft to localStorage:', err);
  }
  return fullDraft;
};

export const clearReportDraft = (): void => {
  inMemoryDraft = null;
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (err) {
    // ignore
  }
};

/**
 * CACHED REPORTS (For offline browsing)
 */
export const getCachedReports = (): Report[] => {
  try {
    const raw = localStorage.getItem(CACHED_REPORTS_KEY);
    if (!raw) return inMemoryReports;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return inMemoryReports;
  }
};

export const setCachedReports = (reports: Report[]): void => {
  inMemoryReports = reports;
  try {
    // Cache the most recent 100 reports for offline viewing
    const slice = reports.slice(0, 100);
    localStorage.setItem(CACHED_REPORTS_KEY, JSON.stringify(slice));
  } catch (err) {
    console.warn('Could not cache reports for offline mode:', err);
  }
};

/**
 * OFFLINE SIMULATION MODE (Testing & demonstration)
 */
export const getIsOfflineSimulated = (): boolean => {
  try {
    return localStorage.getItem(SIMULATE_OFFLINE_KEY) === 'true';
  } catch (err) {
    return false;
  }
};

export const setIsOfflineSimulated = (simulated: boolean): void => {
  try {
    localStorage.setItem(SIMULATE_OFFLINE_KEY, simulated ? 'true' : 'false');
  } catch (err) {
    // ignore
  }
};
