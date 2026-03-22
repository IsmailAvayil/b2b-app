import { create } from 'zustand';

export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  status: 'Critical' | 'Stable' | 'Recovering';
  lastVisit: string;
  avatarUrl?: string;
}

interface PatientState {
  patients: Patient[];
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  setPatients: (patients: Patient[]) => void;
}

export const usePatientStore = create<PatientState>((set) => ({
  patients: [],
  viewMode: 'grid',
  setViewMode: (mode) => set({ viewMode: mode }),
  setPatients: (patients) => set({ patients }),
}));
