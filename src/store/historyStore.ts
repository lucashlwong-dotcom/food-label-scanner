import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanRecord } from '../types/product';

interface HistoryState {
  records: ScanRecord[];
  addRecord: (record: Omit<ScanRecord, 'id' | 'timestamp'>) => void;
  removeRecord: (id: string) => void;
  clearHistory: () => void;
  getRecentRecords: (limit?: number) => ScanRecord[];
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      records: [],
      
      addRecord: (record) => {
        const newRecord: ScanRecord = {
          ...record,
          id: `${Date.now()}-${Math.random().toString(36).substring(7)}`,
          timestamp: Date.now(),
        };
        
        set((state) => ({
          records: [newRecord, ...state.records].slice(0, 100), // Keep max 100 records
        }));
      },
      
      removeRecord: (id) => {
        set((state) => ({
          records: state.records.filter((record) => record.id !== id),
        }));
      },
      
      clearHistory: () => {
        set({ records: [] });
      },
      
      getRecentRecords: (limit = 10) => {
        return get().records.slice(0, limit);
      },
    }),
    {
      name: 'scan-history-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
