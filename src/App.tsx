import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AttendancePage from "./pages/Attendance/AttendancePage";
import EmployeesPage from "./pages/Employees/EmployeesPage";
import BranchOfficePage from "./pages/ManageEmployee/BranchOfficePage";
import DepartmentsPage from "./pages/ManageEmployee/DepartmentsPage";
import EmployeeLevelsPage from "./pages/ManageEmployee/EmployeeLevelsPage";
import EmployeePositionsPage from "./pages/ManageEmployee/EmployeePositionsPage";
import EmployeeSchedulePage from "./pages/ManageEmployee/EmployeeSchedulePage";
import EmployeeStatusEtcPage from "./pages/ManageEmployee/EmployeeStatusEtcPage";
import EmployeeStatusPage from "./pages/ManageEmployee/EmployeeStatusPage";
import GuidelinesPage from "./pages/ManageEmployee/GuidelinesPage";
import OtherFileTypesPage from "./pages/ManageEmployee/OtherFileTypesPage";
import PayFrequencyPage from "./pages/ManageEmployee/PayFrequencyPage";
import LeavesPage from "./pages/Leaves/LeavesPage";
import SalaryGradesPage from "./pages/ManageEmployee/SalaryGradesPage";
import PayrollPage from "./pages/Payroll/PayrollPage";
import OnlineInOutPage from "./pages/OnlineInOut/OnlineInOutPage";
import EmployeePortalPage from "./pages/Portal/EmployeePortalPage";
import PortalRequestPage from "./pages/Portal/PortalRequestPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import BiometricPage from "./pages/ScheduleSetup/BiometricPage";
import HolidayPage from "./pages/ScheduleSetup/HolidayPage";
import PublicIpAddressPage from "./pages/ScheduleSetup/PublicIpAddressPage";
import ShiftBiometricPage from "./pages/ScheduleSetup/ShiftBiometricPage";
import ShiftsPage from "./pages/ScheduleSetup/ShiftsPage";
import ScheduleTemplateBiometricPage from "./pages/ScheduleSetup/ScheduleTemplateBiometricPage";
import ScheduleTemplatesPage from "./pages/ScheduleSetup/ScheduleTemplatesPage";
import RolesPage from "./pages/Users/RolesPage";
import UsersPage from "./pages/Users/UsersPage";
import SubscriptionsPage from "./pages/Subscriptions/SubscriptionsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="manage-employee/salary-grade" element={<SalaryGradesPage />} />
          <Route path="manage-employee/departments" element={<DepartmentsPage />} />
          <Route path="manage-employee/employee-level" element={<EmployeeLevelsPage />} />
          <Route path="manage-employee/employee-status" element={<EmployeeStatusPage />} />
          <Route path="manage-employee/employee-positions" element={<EmployeePositionsPage />} />
          <Route path="manage-employee/employee-schedule" element={<EmployeeSchedulePage />} />
          <Route path="manage-employee/branch-office" element={<BranchOfficePage />} />
          <Route path="manage-employee/guidelines" element={<GuidelinesPage />} />
          <Route path="manage-employee/pay-frequency" element={<PayFrequencyPage />} />
          <Route path="manage-employee/employee-status-etc" element={<EmployeeStatusEtcPage />} />
          <Route path="manage-employee/other-file-types" element={<OtherFileTypesPage />} />
          <Route path="schedule-setup/shifts" element={<ShiftsPage />} />
          <Route path="schedule-setup/templates" element={<ScheduleTemplatesPage />} />
          <Route path="schedule-setup/holiday" element={<HolidayPage />} />
          <Route path="schedule-setup/shift-biometric" element={<ShiftBiometricPage />} />
          <Route path="schedule-setup/template-biometric" element={<ScheduleTemplateBiometricPage />} />
          <Route path="schedule-setup/biometric" element={<BiometricPage />} />
          <Route path="schedule-setup/public-ip" element={<PublicIpAddressPage />} />
          <Route path="guidelines" element={<GuidelinesPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="leaves" element={<LeavesPage />} />
          <Route path="payroll" element={<PayrollPage />} />
          <Route path="online-in-out" element={<OnlineInOutPage />} />
          <Route path="portal" element={<EmployeePortalPage />} />
          <Route path="portal/:requestType" element={<PortalRequestPage />} />
          <Route path="subscriptions" element={<SubscriptionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


