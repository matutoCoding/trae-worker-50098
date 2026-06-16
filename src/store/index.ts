import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  Member,
  Certification,
  Equipment,
  RentRecord,
  Trip,
  FillingRecord,
  DiveSite,
  DiveLog,
  Incident,
  SafetyTraining,
} from '../types';

interface AppState {
  members: Member[];
  certifications: Certification[];
  equipments: Equipment[];
  rentRecords: RentRecord[];
  trips: Trip[];
  fillingRecords: FillingRecord[];
  diveSites: DiveSite[];
  diveLogs: DiveLog[];
  incidents: Incident[];
  safetyTrainings: SafetyTraining[];

  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, data: Partial<Member>) => void;
  deleteMember: (id: string) => void;

  addCertification: (certification: Omit<Certification, 'id'>) => void;
  updateCertification: (id: string, data: Partial<Certification>) => void;
  deleteCertification: (id: string) => void;

  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
  updateEquipment: (id: string, data: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;

  addRentRecord: (rentRecord: Omit<RentRecord, 'id'>) => void;
  updateRentRecord: (id: string, data: Partial<RentRecord>) => void;
  deleteRentRecord: (id: string) => void;

  addTrip: (trip: Omit<Trip, 'id'>) => void;
  updateTrip: (id: string, data: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;

  addFillingRecord: (fillingRecord: Omit<FillingRecord, 'id'>) => void;
  updateFillingRecord: (id: string, data: Partial<FillingRecord>) => void;
  deleteFillingRecord: (id: string) => void;

  addDiveSite: (diveSite: Omit<DiveSite, 'id'>) => void;
  updateDiveSite: (id: string, data: Partial<DiveSite>) => void;
  deleteDiveSite: (id: string) => void;

  addDiveLog: (diveLog: Omit<DiveLog, 'id'>) => void;
  updateDiveLog: (id: string, data: Partial<DiveLog>) => void;
  deleteDiveLog: (id: string) => void;

  addIncident: (incident: Omit<Incident, 'id'>) => void;
  updateIncident: (id: string, data: Partial<Incident>) => void;
  deleteIncident: (id: string) => void;

  addSafetyTraining: (safetyTraining: Omit<SafetyTraining, 'id'>) => void;
  updateSafetyTraining: (id: string, data: Partial<SafetyTraining>) => void;
  deleteSafetyTraining: (id: string) => void;
}

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      members: [],
      certifications: [],
      equipments: [],
      rentRecords: [],
      trips: [],
      fillingRecords: [],
      diveSites: [],
      diveLogs: [],
      incidents: [],
      safetyTrainings: [],

      addMember: (member) =>
        set((state) => ({
          members: [...state.members, { ...member, id: generateId() }],
        })),
      updateMember: (id, data) =>
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, ...data } : m
          ),
        })),
      deleteMember: (id) =>
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
        })),

      addCertification: (certification) =>
        set((state) => ({
          certifications: [
            ...state.certifications,
            { ...certification, id: generateId() },
          ],
        })),
      updateCertification: (id, data) =>
        set((state) => ({
          certifications: state.certifications.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),
      deleteCertification: (id) =>
        set((state) => ({
          certifications: state.certifications.filter((c) => c.id !== id),
        })),

      addEquipment: (equipment) =>
        set((state) => ({
          equipments: [...state.equipments, { ...equipment, id: generateId() }],
        })),
      updateEquipment: (id, data) =>
        set((state) => ({
          equipments: state.equipments.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        })),
      deleteEquipment: (id) =>
        set((state) => ({
          equipments: state.equipments.filter((e) => e.id !== id),
        })),

      addRentRecord: (rentRecord) =>
        set((state) => ({
          rentRecords: [
            ...state.rentRecords,
            { ...rentRecord, id: generateId() },
          ],
        })),
      updateRentRecord: (id, data) =>
        set((state) => ({
          rentRecords: state.rentRecords.map((r) =>
            r.id === id ? { ...r, ...data } : r
          ),
        })),
      deleteRentRecord: (id) =>
        set((state) => ({
          rentRecords: state.rentRecords.filter((r) => r.id !== id),
        })),

      addTrip: (trip) =>
        set((state) => ({
          trips: [...state.trips, { ...trip, id: generateId() }],
        })),
      updateTrip: (id, data) =>
        set((state) => ({
          trips: state.trips.map((t) => (t.id === id ? { ...t, ...data } : t)),
        })),
      deleteTrip: (id) =>
        set((state) => ({
          trips: state.trips.filter((t) => t.id !== id),
        })),

      addFillingRecord: (fillingRecord) =>
        set((state) => ({
          fillingRecords: [
            ...state.fillingRecords,
            { ...fillingRecord, id: generateId() },
          ],
        })),
      updateFillingRecord: (id, data) =>
        set((state) => ({
          fillingRecords: state.fillingRecords.map((f) =>
            f.id === id ? { ...f, ...data } : f
          ),
        })),
      deleteFillingRecord: (id) =>
        set((state) => ({
          fillingRecords: state.fillingRecords.filter((f) => f.id !== id),
        })),

      addDiveSite: (diveSite) =>
        set((state) => ({
          diveSites: [...state.diveSites, { ...diveSite, id: generateId() }],
        })),
      updateDiveSite: (id, data) =>
        set((state) => ({
          diveSites: state.diveSites.map((d) =>
            d.id === id ? { ...d, ...data } : d
          ),
        })),
      deleteDiveSite: (id) =>
        set((state) => ({
          diveSites: state.diveSites.filter((d) => d.id !== id),
        })),

      addDiveLog: (diveLog) =>
        set((state) => ({
          diveLogs: [...state.diveLogs, { ...diveLog, id: generateId() }],
        })),
      updateDiveLog: (id, data) =>
        set((state) => ({
          diveLogs: state.diveLogs.map((d) =>
            d.id === id ? { ...d, ...data } : d
          ),
        })),
      deleteDiveLog: (id) =>
        set((state) => ({
          diveLogs: state.diveLogs.filter((d) => d.id !== id),
        })),

      addIncident: (incident) =>
        set((state) => ({
          incidents: [...state.incidents, { ...incident, id: generateId() }],
        })),
      updateIncident: (id, data) =>
        set((state) => ({
          incidents: state.incidents.map((i) =>
            i.id === id ? { ...i, ...data } : i
          ),
        })),
      deleteIncident: (id) =>
        set((state) => ({
          incidents: state.incidents.filter((i) => i.id !== id),
        })),

      addSafetyTraining: (safetyTraining) =>
        set((state) => ({
          safetyTrainings: [
            ...state.safetyTrainings,
            { ...safetyTraining, id: generateId() },
          ],
        })),
      updateSafetyTraining: (id, data) =>
        set((state) => ({
          safetyTrainings: state.safetyTrainings.map((s) =>
            s.id === id ? { ...s, ...data } : s
          ),
        })),
      deleteSafetyTraining: (id) =>
        set((state) => ({
          safetyTrainings: state.safetyTrainings.filter((s) => s.id !== id),
        })),
    }),
    {
      name: 'dive-club-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
