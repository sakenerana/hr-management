import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AttendancePage from "./pages/Attendance/AttendancePage";
import EmployeesPage from "./pages/Employees/EmployeesPage";
import EmployeesNewPage from "./pages/Employees/EmployeesNewPage";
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
import AdminLeaveApplicationsPage from "./pages/Leaves/AdminLeaveApplicationsPage";
import AdminAdvancesApplicationsPage from "./pages/Advances/AdminAdvancesApplicationsPage";
import AdminOvertimeApplicationsPage from "./pages/Overtime/AdminOvertimeApplicationsPage";
import AdminUndertimeApplicationsPage from "./pages/Undertime/AdminUndertimeApplicationsPage";
import AdminTravelOrderApplicationsPage from "./pages/TravelOrder/AdminTravelOrderApplicationsPage";
import AdminChangeShiftApplicationsPage from "./pages/ChangeShift/AdminChangeShiftApplicationsPage";
import AdminChangeDayoffApplicationsPage from "./pages/ChangeDayoff/AdminChangeDayoffApplicationsPage";
import AdminComplaintApplicationsPage from "./pages/Complaint/AdminComplaintApplicationsPage";
import AdminSettingsPage from "./pages/Settings/AdminSettingsPage";
import MemorandumPage from "./pages/ProductivityTools/MemorandumPage";
import OffenseSanctionsPage from "./pages/ProductivityTools/OffenseSanctionsPage";
import OffenseNaturesPage from "./pages/ProductivityTools/OffenseNaturesPage";
import OffenseLevelsPage from "./pages/ProductivityTools/OffenseLevelsPage";
import CodeOfConductNaturePage from "./pages/ProductivityTools/CodeOfConductNaturePage";
import AssetTypesPage from "./pages/AssetManagement/AssetTypesPage";
import LocationTypesPage from "./pages/AssetManagement/LocationTypesPage";
import BrandTypesPage from "./pages/AssetManagement/BrandTypesPage";
import ModelTypesPage from "./pages/AssetManagement/ModelTypesPage";
import SupplierTypesPage from "./pages/AssetManagement/SupplierTypesPage";
import ConditionTypesPage from "./pages/AssetManagement/ConditionTypesPage";
import OvertimeTypesPage from "./pages/ApplicationSetup/OvertimeTypesPage";
import LeaveTypesPage from "./pages/ApplicationSetup/LeaveTypesPage";
import SalaryGradesPage from "./pages/ManageEmployee/SalaryGradesPage";
import PayrollPage from "./pages/Payroll/PayrollPage";
import OnlineInOutPage from "./pages/OnlineInOut/OnlineInOutPage";
import EmployeePortalPage from "./pages/Portal/EmployeePortalPage";
import AdvancesApplicationNewPage from "./pages/Portal/AdvancesApplicationNewPage";
import ChangeShiftApplicationNewPage from "./pages/Portal/ChangeShiftApplicationNewPage";
import ComplaintApplicationNewPage from "./pages/Portal/ComplaintApplicationNewPage";
import LeaveApplicationNewPage from "./pages/Portal/LeaveApplicationNewPage";
import OvertimeApplicationNewPage from "./pages/Portal/OvertimeApplicationNewPage";
import TravelOrderApplicationNewPage from "./pages/Portal/TravelOrderApplicationNewPage";
import UndertimeApplicationNewPage from "./pages/Portal/UndertimeApplicationNewPage";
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
import RolesNewPage from "./pages/Users/RolesNewPage";
import UsersNewPage from "./pages/Users/UsersNewPage";
import UsersPage from "./pages/Users/UsersPage";
import SubscriptionsPage from "./pages/Subscriptions/SubscriptionsPage";
import SubscriptionsNewPage from "./pages/Subscriptions/SubscriptionsNewPage";
import PhilhealthSetupPage from "./pages/PremiumSetup/PhilhealthSetupPage";
import SssPremiumSetupPage from "./pages/PremiumSetup/SssPremiumSetupPage";
import WithholdingTaxSetupPage from "./pages/PremiumSetup/WithholdingTaxSetupPage";
import DeductionInstitutionsPage from "./pages/DeductionsEarnings/DeductionInstitutionsPage";
import EmployeeBenefitsPage from "./pages/DeductionsEarnings/EmployeeBenefitsPage";
import EmployeeDeductionsPage from "./pages/DeductionsEarnings/EmployeeDeductionsPage";
import PledgeTypesPage from "./pages/DeductionsEarnings/PledgeTypesPage";
import ReportColumnsPage from "./pages/ManageFormula/ReportColumnsPage";
import ReportDesignerPage from "./pages/ManageFormula/ReportDesignerPage";
import CostCenterPage from "./pages/ManageFormula/CostCenterPage";
import BillingHistoryPage from "./pages/Bills/BillingHistoryPage";
import BillingPerSubscriptionPage from "./pages/Bills/BillingPerSubscriptionPage";
import ApproverAssigningPage from "./pages/ApplicationApprovers/ApproverAssigningPage";
import ApproversPage from "./pages/ApplicationApprovers/ApproversPage";
import DurationPage from "./pages/ApplicationApprovers/DurationPage";
import RatingsPage from "./pages/Evaluation/RatingsPage";
import TemplatesPage from "./pages/Evaluation/TemplatesPage";
import QuestionsPage from "./pages/Evaluation/QuestionsPage";
import EvaluatorGroupsPage from "./pages/Evaluation/EvaluatorGroupsPage";
import EvaluationsPage from "./pages/Evaluation/EvaluationsPage";
import EvaluatorTagsPage from "./pages/Evaluation/EvaluatorTagsPage";
import DeductionsPage from "./pages/Deductions/DeductionsPage";
import EmployeeReportPage from "./pages/Reports/EmployeeReportPage";
import GovernmentContributionReportPage from "./pages/Reports/GovernmentContributionReportPage";
import PayrollFactorReportPage from "./pages/Reports/PayrollFactorReportPage";
import PayrollSummaryReportPage from "./pages/Reports/PayrollSummaryReportPage";
import CustomReportPage from "./pages/Reports/CustomReportPage";
import RemittanceAccountingReportPage from "./pages/Reports/RemittanceAccountingReportPage";
import DailyTimeRecordPage from "./pages/DTR/DailyTimeRecordPage";
import AdminDtrMonitoringPage from "./pages/DTR/AdminDtrMonitoringPage";
import AdminPerformanceBasedRecordPage from "./pages/DTR/AdminPerformanceBasedRecordPage";
import InquiryPage from "./pages/DTR/InquiryPage";
import MonitoringPage from "./pages/DTR/MonitoringPage";
import PostedPage from "./pages/DTR/PostedPage";
import LoginPage from "./pages/Auth/LoginPage";
import SignupPage from "./pages/Auth/SignupPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="users/new" element={<UsersNewPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="roles/new" element={<RolesNewPage />} />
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
          <Route path="employees/new" element={<EmployeesNewPage />} />
          <Route path="periods" element={<AttendancePage />} />
          <Route path="attendance" element={<Navigate to="/periods" replace />} />
          <Route path="leaves" element={<LeavesPage />} />
          <Route path="leave-applications" element={<AdminLeaveApplicationsPage />} />
          <Route path="advances-applications" element={<AdminAdvancesApplicationsPage />} />
          <Route path="overtime-applications" element={<AdminOvertimeApplicationsPage />} />
          <Route path="undertime-applications" element={<AdminUndertimeApplicationsPage />} />
          <Route path="travel-order-applications" element={<AdminTravelOrderApplicationsPage />} />
          <Route path="change-shift-applications" element={<AdminChangeShiftApplicationsPage />} />
          <Route path="change-dayoff-applications" element={<AdminChangeDayoffApplicationsPage />} />
          <Route path="complaint-applications" element={<AdminComplaintApplicationsPage />} />
          <Route path="admin-settings" element={<AdminSettingsPage />} />
          <Route path="memorandum" element={<MemorandumPage />} />
          <Route path="offense-sanctions" element={<OffenseSanctionsPage />} />
          <Route path="offense-natures" element={<OffenseNaturesPage />} />
          <Route path="offense-levels" element={<OffenseLevelsPage />} />
          <Route path="code-of-conduct-nature" element={<CodeOfConductNaturePage />} />
          <Route path="asset-types" element={<AssetTypesPage />} />
          <Route path="location-types" element={<LocationTypesPage />} />
          <Route path="brand-types" element={<BrandTypesPage />} />
          <Route path="model-types" element={<ModelTypesPage />} />
          <Route path="supplier-types" element={<SupplierTypesPage />} />
          <Route path="condition-types" element={<ConditionTypesPage />} />
          <Route path="application-setup/overtime-types" element={<OvertimeTypesPage />} />
          <Route path="application-setup/leave-types" element={<LeaveTypesPage />} />
          <Route path="payroll" element={<PayrollPage />} />
          <Route path="online-in-out" element={<OnlineInOutPage />} />
          <Route path="portal" element={<EmployeePortalPage />} />
          <Route path="portal/leave/new" element={<LeaveApplicationNewPage />} />
          <Route path="portal/overtime/new" element={<OvertimeApplicationNewPage />} />
          <Route path="portal/undertime/new" element={<UndertimeApplicationNewPage />} />
          <Route path="portal/travel-order/new" element={<TravelOrderApplicationNewPage />} />
          <Route path="portal/change-shift/new" element={<ChangeShiftApplicationNewPage />} />
          <Route path="portal/complaint/new" element={<ComplaintApplicationNewPage />} />
          <Route path="portal/advances/new" element={<AdvancesApplicationNewPage />} />
          <Route path="portal/:requestType" element={<PortalRequestPage />} />
          <Route path="daily-time-record" element={<DailyTimeRecordPage />} />
          <Route path="dtr-monitoring" element={<AdminDtrMonitoringPage />} />
          <Route path="performance-based-record" element={<AdminPerformanceBasedRecordPage />} />
          <Route path="dtr/posted" element={<PostedPage />} />
          <Route path="dtr/monitoring" element={<MonitoringPage />} />
          <Route path="dtr/inquiry" element={<InquiryPage />} />
          <Route path="deductions" element={<DeductionsPage />} />
          <Route path="employee-report" element={<EmployeeReportPage />} />
          <Route path="government-contribution-report" element={<GovernmentContributionReportPage />} />
          <Route path="payroll-factor-report" element={<PayrollFactorReportPage />} />
          <Route path="payroll-summary-report" element={<PayrollSummaryReportPage />} />
          <Route path="custom-report" element={<CustomReportPage />} />
          <Route path="remittance-accounting-report" element={<RemittanceAccountingReportPage />} />
          <Route path="subscriptions" element={<SubscriptionsPage />} />
          <Route path="subscriptions/new" element={<SubscriptionsNewPage />} />
          <Route path="philhealth" element={<PhilhealthSetupPage />} />
          <Route path="sss-premium" element={<SssPremiumSetupPage />} />
          <Route path="withholding-tax" element={<WithholdingTaxSetupPage />} />
          <Route path="deduction-institutions" element={<DeductionInstitutionsPage />} />
          <Route path="employee-benefits" element={<EmployeeBenefitsPage />} />
          <Route path="employee-deductions" element={<EmployeeDeductionsPage />} />
          <Route path="pledge-types" element={<PledgeTypesPage />} />
          <Route path="report-columns" element={<ReportColumnsPage />} />
          <Route path="report-designer" element={<ReportDesignerPage />} />
          <Route path="cost-center" element={<CostCenterPage />} />
          <Route path="billing-history" element={<BillingHistoryPage />} />
          <Route path="billing-per-subscription" element={<BillingPerSubscriptionPage />} />
          <Route path="approver-assigning" element={<ApproverAssigningPage />} />
          <Route path="approvers" element={<ApproversPage />} />
          <Route path="duration" element={<DurationPage />} />
          <Route path="ratings" element={<RatingsPage />} />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="questions" element={<QuestionsPage />} />
          <Route path="evaluator-groups" element={<EvaluatorGroupsPage />} />
          <Route path="evaluations" element={<EvaluationsPage />} />
          <Route path="evaluator-tags" element={<EvaluatorTagsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


