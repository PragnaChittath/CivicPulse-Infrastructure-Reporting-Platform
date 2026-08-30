import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import {
  OfflineQueuedReport,
  Report,
  ReportDraft,
  SmsNotification,
} from '../types';
import {
  getOfflineQueue,
  saveOfflineQueue,
  enqueueOfflineReport,
  updateQueuedReport,
  removeQueuedReport,
  clearSyncedReportsFromQueue,
  getSavedDraft,
  saveReportDraft,
  clearReportDraft,
  getCachedReports,
  setCachedReports,
  getIsOfflineSimulated,
  setIsOfflineSimulated,
} from '../utils/offlineStorage';

interface SyncResult {
  total: number;
  syncedCount: number;
  failedCount: number;
  syncedReports: Array<{ report: Report; smsAlert?: SmsNotification }>;
}

interface OfflineSyncContextType {
  isOnline: boolean;
  isSimulatedOffline: boolean;
  toggleSimulateOffline: () => void;
  queuedReports: OfflineQueuedReport[];
  pendingCount: number;
  isSyncing: boolean;
  lastSyncTime: string | null;
  lastSyncResult: SyncResult | null;
  enqueueReport: (payload: OfflineQueuedReport['payload']) => OfflineQueuedReport;
  removeQueuedItem: (id: string) => void;
  clearSyncedItems: () => void;
  syncQueueNow: () => Promise<SyncResult>;
  // Drafts
  activeDraft: ReportDraft | null;
  saveDraft: (draft: Partial<ReportDraft>) => ReportDraft;
  clearDraft: () => void;
  // Offline cache
  cachedReports: Report[];
  updateCachedReports: (reports: Report[]) => void;
  // Sync event subscriber
  registerSyncCallback: (cb: (report: Report, smsAlert?: SmsNotification) => void) => () => void;
}

const OfflineSyncContext = createContext<OfflineSyncContextType | undefined>(undefined);

export const OfflineSyncProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [browserOnline, setBrowserOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isSimulatedOffline, setIsSimulatedOfflineState] = useState<boolean>(() =>
    getIsOfflineSimulated()
  );
  const [queuedReports, setQueuedReports] = useState<OfflineQueuedReport[]>(() =>
    getOfflineQueue()
  );
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);
  const [lastSyncResult, setLastSyncResult] = useState<SyncResult | null>(null);
  const [activeDraft, setActiveDraft] = useState<ReportDraft | null>(() => getSavedDraft());
  const [cachedReports, setCachedReportsState] = useState<Report[]>(() => getCachedReports());

  const syncCallbacksRef = useRef<Array<(report: Report, smsAlert?: SmsNotification) => void>>([]);
  const isSyncingRef = useRef(false);

  // Effective online status
  const isOnline = browserOnline && !isSimulatedOffline;

  // Listen to browser network connectivity
  useEffect(() => {
    const handleOnline = () => setBrowserOnline(true);
    const handleOffline = () => setBrowserOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Reload queue from storage
  const refreshQueue = useCallback(() => {
    setQueuedReports(getOfflineQueue());
  }, []);

  // Toggle simulated offline mode
  const toggleSimulateOffline = () => {
    setIsSimulatedOfflineState((prev) => {
      const next = !prev;
      setIsOfflineSimulated(next);
      return next;
    });
  };

  // Add report to offline queue
  const enqueueReport = useCallback((payload: OfflineQueuedReport['payload']): OfflineQueuedReport => {
    const item = enqueueOfflineReport(payload);
    refreshQueue();
    return item;
  }, [refreshQueue]);

  // Remove single item from queue
  const removeQueuedItem = useCallback((id: string) => {
    removeQueuedReport(id);
    refreshQueue();
  }, [refreshQueue]);

  // Clear already synced items
  const clearSyncedItems = useCallback(() => {
    clearSyncedReportsFromQueue();
    refreshQueue();
  }, [refreshQueue]);

  // Update cached reports
  const updateCachedReports = useCallback((reports: Report[]) => {
    setCachedReports(reports);
    setCachedReportsState(reports);
  }, []);

  // Draft operations
  const saveDraft = useCallback((draft: Partial<ReportDraft>): ReportDraft => {
    const saved = saveReportDraft(draft);
    setActiveDraft(saved);
    return saved;
  }, []);

  const clearDraft = useCallback(() => {
    clearReportDraft();
    setActiveDraft(null);
  }, []);

  // Register listener for newly synced reports
  const registerSyncCallback = useCallback(
    (cb: (report: Report, smsAlert?: SmsNotification) => void) => {
      syncCallbacksRef.current.push(cb);
      return () => {
        syncCallbacksRef.current = syncCallbacksRef.current.filter((fn) => fn !== cb);
      };
    }
  );

  // Core Synchronization Function
  const syncQueueNow = useCallback(async (): Promise<SyncResult> => {
    if (isSyncingRef.current) {
      return { total: 0, syncedCount: 0, failedCount: 0, syncedReports: [] };
    }

    const currentQueue = getOfflineQueue();
    const pendingItems = currentQueue.filter(
      (item) => item.syncStatus === 'queued' || item.syncStatus === 'failed'
    );

    if (pendingItems.length === 0) {
      return { total: 0, syncedCount: 0, failedCount: 0, syncedReports: [] };
    }

    if (!navigator.onLine || getIsOfflineSimulated()) {
      return { total: pendingItems.length, syncedCount: 0, failedCount: pendingItems.length, syncedReports: [] };
    }

    isSyncingRef.current = true;
    setIsSyncing(true);

    const result: SyncResult = {
      total: pendingItems.length,
      syncedCount: 0,
      failedCount: 0,
      syncedReports: [],
    };

    for (const item of pendingItems) {
      try {
        updateQueuedReport(item.id, {
          syncStatus: 'syncing',
          syncAttempts: (item.syncAttempts || 0) + 1,
        });
        refreshQueue();

        const response = await fetch('/api/reports', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Offline-Client-Id': item.id,
            'X-Offline-Captured-At': item.capturedAt,
          },
          body: JSON.stringify({
            ...item.payload,
            offlineDraftId: item.id,
            clientTrackingCode: item.clientTrackingCode,
          }),
        });

        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        if (data.report) {
          updateQueuedReport(item.id, {
            syncStatus: 'synced',
            syncedReportId: data.report.id,
            syncedAt: new Date().toISOString(),
            lastError: undefined,
          });

          result.syncedCount++;
          result.syncedReports.push({
            report: data.report,
            smsAlert: data.smsAlert,
          });

          // Dispatch to callbacks
          syncCallbacksRef.current.forEach((cb) => {
            try {
              cb(data.report, data.smsAlert);
            } catch (err) {
              console.error('Error in sync callback subscriber:', err);
            }
          });
        } else {
          throw new Error(data.error || 'Server did not return a created report');
        }
      } catch (err: any) {
        console.error(`Failed to sync offline item ${item.id}:`, err);
        result.failedCount++;
        updateQueuedReport(item.id, {
          syncStatus: 'failed',
          lastError: err?.message || 'Network communication error',
        });
      }
    }

    setLastSyncTime(new Date().toISOString());
    setLastSyncResult(result);
    isSyncingRef.current = false;
    setIsSyncing(false);
    refreshQueue();

    return result;
  }, [refreshQueue]);

  // Automatic Background Sync when network returns or changes
  useEffect(() => {
    if (isOnline) {
      const pending = queuedReports.filter(
        (r) => r.syncStatus === 'queued' || r.syncStatus === 'failed'
      );
      if (pending.length > 0 && !isSyncingRef.current) {
        // Small delay to allow connection stabilization
        const timer = setTimeout(() => {
          syncQueueNow();
        }, 1200);
        return () => clearTimeout(timer);
      }
    }
  }, [isOnline, queuedReports.length, syncQueueNow]);

  // Periodic heartbeat sync check every 45s when online
  useEffect(() => {
    const interval = setInterval(() => {
      if (isOnline && !isSyncingRef.current) {
        const queue = getOfflineQueue();
        const hasPending = queue.some((r) => r.syncStatus === 'queued');
        if (hasPending) {
          syncQueueNow();
        }
      }
    }, 45000);
    return () => clearInterval(interval);
  }, [isOnline, syncQueueNow]);

  const pendingCount = queuedReports.filter(
    (item) => item.syncStatus === 'queued' || item.syncStatus === 'failed' || item.syncStatus === 'syncing'
  ).length;

  return (
    <OfflineSyncContext.Provider
      value={{
        isOnline,
        isSimulatedOffline,
        toggleSimulateOffline,
        queuedReports,
        pendingCount,
        isSyncing,
        lastSyncTime,
        lastSyncResult,
        enqueueReport,
        removeQueuedItem,
        clearSyncedItems,
        syncQueueNow,
        activeDraft,
        saveDraft,
        clearDraft,
        cachedReports,
        updateCachedReports,
        registerSyncCallback,
      }}
    >
      {children}
    </OfflineSyncContext.Provider>
  );
};

export const useOfflineSync = (): OfflineSyncContextType => {
  const context = useContext(OfflineSyncContext);
  if (!context) {
    throw new Error('useOfflineSync must be used within an OfflineSyncProvider');
  }
  return context;
};
