import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  attendanceSeed,
  employeeSeed,
  leaveSeed,
  overtimeSeed,
  payrollSeed,
  travelOrderSeed,
  undertimeSeed,
} from "../data/mockData";
import { createId } from "../utils/hrUtils";

const initialProfile = {
  employeeId: "emp-001",
  bio: "People-first team lead focused on culture, delivery, and sustainable growth.",
  emergencyContact: "Jordan Thompson - +1 555-830-1002",
};

const initialState = {
  darkMode: false,
  employees: employeeSeed,
  attendance: attendanceSeed,
  leaves: leaveSeed,
  overtimeRequests: overtimeSeed,
  undertimeRequests: undertimeSeed,
  travelOrders: travelOrderSeed,
  payroll: payrollSeed,
  profile: initialProfile,
};

function ensureArray(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

function ensureProfile(value) {
  return value && typeof value === "object"
    ? { ...initialProfile, ...value }
    : initialProfile;
}

const safeLocalStorage = createJSONStorage(() => ({
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      // Ignore storage write failures and keep the app usable.
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      // Ignore storage cleanup failures.
    }
  },
}));

export const useHrStore = create(
  persist(
    (set) => ({
      ...initialState,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      addEmployee: (employee) =>
        set((state) => ({
          employees: [{ ...employee, id: createId("emp") }, ...ensureArray(state.employees, employeeSeed)],
        })),
      updateEmployee: (employeeId, payload) =>
        set((state) => ({
          employees: ensureArray(state.employees, employeeSeed).map((employee) =>
            employee.id === employeeId ? { ...employee, ...payload } : employee,
          ),
        })),
      deleteEmployee: (employeeId) =>
        set((state) => ({
          employees: ensureArray(state.employees, employeeSeed).filter((employee) => employee.id !== employeeId),
          attendance: ensureArray(state.attendance, attendanceSeed).filter((item) => item.employeeId !== employeeId),
          leaves: ensureArray(state.leaves, leaveSeed).filter((item) => item.employeeId !== employeeId),
          overtimeRequests: ensureArray(state.overtimeRequests, overtimeSeed).filter((item) => item.employeeId !== employeeId),
          undertimeRequests: ensureArray(state.undertimeRequests, undertimeSeed).filter((item) => item.employeeId !== employeeId),
          travelOrders: ensureArray(state.travelOrders, travelOrderSeed).filter((item) => item.employeeId !== employeeId),
          payroll: ensureArray(state.payroll, payrollSeed).filter((item) => item.employeeId !== employeeId),
        })),
      timeInEmployee: (employeeId) =>
        set((state) => {
          const safeAttendance = ensureArray(state.attendance, attendanceSeed);
          const today = new Date().toISOString().slice(0, 10);
          const existing = safeAttendance.find((item) => item.employeeId === employeeId && item.date === today);
          const timeIn = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });

          if (existing) {
            return {
              attendance: safeAttendance.map((item) =>
                item.id === existing.id ? { ...item, timeIn, timeOut: existing.timeOut && existing.timeOut < timeIn ? null : existing.timeOut } : item,
              ),
            };
          }

          return {
            attendance: [{ id: createId("att"), employeeId, date: today, timeIn, timeOut: null }, ...safeAttendance],
          };
        }),
      timeOutEmployee: (employeeId) =>
        set((state) => {
          const safeAttendance = ensureArray(state.attendance, attendanceSeed);
          const today = new Date().toISOString().slice(0, 10);
          const existing = safeAttendance.find((item) => item.employeeId === employeeId && item.date === today);

          if (!existing) {
            return state;
          }

          const timeOut = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });

          return {
            attendance: safeAttendance.map((item) => (item.id === existing.id ? { ...item, timeOut } : item)),
          };
        }),
      applyLeave: (leave) =>
        set((state) => ({
          leaves: [{ ...leave, id: createId("leave"), status: "Pending" }, ...ensureArray(state.leaves, leaveSeed)],
        })),
      updateLeaveStatus: (leaveId, status) =>
        set((state) => ({
          leaves: ensureArray(state.leaves, leaveSeed).map((leave) =>
            leave.id === leaveId ? { ...leave, status } : leave,
          ),
        })),
      addOvertimeRequest: (request) =>
        set((state) => ({
          overtimeRequests: [
            { ...request, id: createId("ot"), status: "Pending", filedAt: new Date().toISOString().slice(0, 10) },
            ...ensureArray(state.overtimeRequests, overtimeSeed),
          ],
        })),
      addUndertimeRequest: (request) =>
        set((state) => ({
          undertimeRequests: [
            { ...request, id: createId("ut"), status: "Pending", filedAt: new Date().toISOString().slice(0, 10) },
            ...ensureArray(state.undertimeRequests, undertimeSeed),
          ],
        })),
      addTravelOrder: (request) =>
        set((state) => ({
          travelOrders: [
            { ...request, id: createId("to"), status: "Pending", filedAt: new Date().toISOString().slice(0, 10) },
            ...ensureArray(state.travelOrders, travelOrderSeed),
          ],
        })),
      updateProfile: (payload) =>
        set((state) => {
          const safeProfile = ensureProfile(state.profile);
          const safeEmployees = ensureArray(state.employees, employeeSeed);

          return {
            profile: { ...safeProfile, ...payload },
            employees: safeEmployees.map((employee) =>
              employee.id === safeProfile.employeeId ? { ...employee, ...payload } : employee,
            ),
          };
        }),
    }),
    {
      name: "hrms-storage-v3",
      version: 3,
      storage: safeLocalStorage,
      partialize: (state) => ({
        darkMode: state.darkMode,
        employees: state.employees,
        attendance: state.attendance,
        leaves: state.leaves,
        overtimeRequests: state.overtimeRequests,
        undertimeRequests: state.undertimeRequests,
        travelOrders: state.travelOrders,
        payroll: state.payroll,
        profile: state.profile,
      }),
      merge: (persistedState, currentState) => {
        const state = persistedState && typeof persistedState === "object" ? persistedState : {};

        return {
          ...currentState,
          darkMode: typeof state.darkMode === "boolean" ? state.darkMode : currentState.darkMode,
          employees: ensureArray(state.employees, currentState.employees),
          attendance: ensureArray(state.attendance, currentState.attendance),
          leaves: ensureArray(state.leaves, currentState.leaves),
          overtimeRequests: ensureArray(state.overtimeRequests, currentState.overtimeRequests),
          undertimeRequests: ensureArray(state.undertimeRequests, currentState.undertimeRequests),
          travelOrders: ensureArray(state.travelOrders, currentState.travelOrders),
          payroll: ensureArray(state.payroll, currentState.payroll),
          profile: ensureProfile(state.profile),
        };
      },
    },
  ),
);
