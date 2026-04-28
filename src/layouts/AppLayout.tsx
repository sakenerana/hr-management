import {
  AppstoreOutlined,
  BankOutlined,
  AuditOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CloseOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  FileTextOutlined,
  NotificationOutlined,
  SettingOutlined,
  TeamOutlined,
  IdcardOutlined,
  LogoutOutlined,
  MessageOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  RightCircleFilled,
  SafetyCertificateOutlined,
  ScheduleOutlined,
  SolutionOutlined,
  UserOutlined,
  UserSwitchOutlined,
  WalletOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Input, Layout, Menu } from "antd";
import type { MenuProps } from "antd";
import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useHrStore } from "../store/hrStore";

const { Content, Header, Sider } = Layout;
const { Search } = Input;
type MenuItem = Required<MenuProps>["items"][number];

const drawerMenuLabel = (label: string) => (
  <span className="drawer-menu-label flex items-center justify-between gap-2 pr-1">
    <span>{label}</span>
    <span className="drawer-menu-chevron text-[13px] leading-none" aria-hidden>
      ›
    </span>
  </span>
);

const portalChildren = [
  { key: "/portal/leave", label: "Leave" },
  { key: "/portal/overtime", label: "Overtime" },
  { key: "/portal/undertime", label: "Undertime" },
  { key: "/portal/travel-order", label: "Travel Order" },
  { key: "/portal/change-shift", label: "Change Shift" },
  { key: "/portal/complaint", label: "Complaint" },
  { key: "/portal/advances", label: "Advances" },
];

const userManagementChildren = [
  { key: "/users", label: "Users" },
  { key: "/roles", label: "Roles" },
];
const manageEmployeeChildren = [
  { key: "/manage-employee/salary-grade", label: "Salary Grade" },
  { key: "/manage-employee/departments", label: "Departments" },
  { key: "/manage-employee/employee-level", label: "Employee Level" },
  { key: "/manage-employee/employee-status", label: "Employee Status" },
  { key: "/manage-employee/employee-positions", label: "Employee Positions" },
  { key: "/manage-employee/employee-schedule", label: "Employee Schedule" },
  { key: "/manage-employee/branch-office", label: "Branch/Office" },
  { key: "/manage-employee/guidelines", label: "Guidelines" },
  { key: "/manage-employee/pay-frequency", label: "Pay Frequency" },
  { key: "/manage-employee/employee-status-etc", label: "Employee Status etc." },
  { key: "/manage-employee/other-file-types", label: "Other File Types" },
];
const scheduleSetupChildren = [
  { key: "/schedule-setup/shifts", label: "Shifts" },
  { key: "/schedule-setup/templates", label: "Schedule Templates" },
  { key: "/schedule-setup/holiday", label: "Holiday" },
  { key: "/schedule-setup/shift-biometric", label: "Shift(Biometric)" },
  { key: "/schedule-setup/template-biometric", label: "Schedule Template (Biometric)" },
  { key: "/schedule-setup/biometric", label: "Biometric" },
];
const guidelinesChildren = [
  { key: "/guidelines", label: "Employee Guidelines" },
];
const dtrChildren = [
  { key: "/dtr/posted", label: "Posted" },
  { key: "/dtr/monitoring", label: "Monitoring" },
  { key: "/dtr/inquiry", label: "Inquiry" },
];
const ipAddressChildren = [
  { key: "/schedule-setup/public-ip", label: "Public IP Address" },
];
const administrationChildren = [
  { key: "/employees?drawer=administration", label: "Employees", badge: "342" },
  { key: "/periods?drawer=administration", label: "Periods" },
  { key: "/payroll?drawer=administration", label: "Payroll" },
  { key: "/deductions?drawer=administration", label: "Deductions" },
  { key: "/daily-time-record?drawer=administration", label: "Daily Time Record" },
  { key: "/dtr-monitoring?drawer=administration", label: "DTR Monitoring" },
  { key: "/performance-based-record?drawer=administration", label: "Performance Based Record" },
  { key: "/leave-applications?drawer=administration", label: "Leave" },
  { key: "/advances-applications?drawer=administration", label: "Advances" },
  { key: "/overtime-applications?drawer=administration", label: "Overtime" },
  { key: "/undertime-applications?drawer=administration", label: "Undertime" },
  { key: "/travel-order-applications?drawer=administration", label: "Travel Order" },
  { key: "/change-shift-applications?drawer=administration", label: "Change Shift" },
  { key: "/change-dayoff-applications?drawer=administration", label: "Change Dayoff" },
  { key: "/complaint-applications?drawer=administration", label: "Complaint" },
  { key: "/users?drawer=administration", label: "Users", badge: "3" },
  { key: "/admin-settings?drawer=administration", label: "Settings" },
];
const reportChildren = [
  { key: "/employees?drawer=report&report=employee", label: "Employee Report" },
  { key: "/subscriptions?drawer=report&report=gov-contribution", label: "Government Contribution Report" },
  { key: "/payroll?drawer=report&report=payroll-factor", label: "Payroll Factor Report" },
  { key: "/payroll?drawer=report&report=payroll-summary", label: "Payroll Summary" },
  { key: "/dashboard?drawer=report&report=custom", label: "Custom Report" },
  { key: "/subscriptions?drawer=report&report=remittance", label: "Remittance Accounting Report" },
];
const productivityToolsChildren = [
  { key: "/memorandum?drawer=productivity-tools", label: "Memorandum" },
  { key: "/employees?drawer=productivity-tools&tool=pms", label: "PMS" },
  { key: "/offense-sanctions?drawer=productivity-tools", label: "Offense Sanctions" },
  { key: "/offense-natures?drawer=productivity-tools", label: "Offense Natures" },
  { key: "/offense-levels?drawer=productivity-tools", label: "Offense levels" },
  { key: "/code-of-conduct-nature?drawer=productivity-tools", label: "Code of Conduct" },
];
const assetManagementChildren = [
  { key: "/asset-types?drawer=asset-management", label: "Asset Types" },
  { key: "/location-types?drawer=asset-management", label: "Location Types" },
  { key: "/brand-types?drawer=asset-management", label: "Brand Types" },
  { key: "/model-types?drawer=asset-management", label: "Model Types" },
  { key: "/supplier-types?drawer=asset-management", label: "Supplier Types" },
  { key: "/condition-types?drawer=asset-management", label: "Condition Types" },
];
const applicationSetupChildren = [
  { key: "/application-setup/overtime-types?drawer=application-setup", label: "Overtime Types" },
  { key: "/application-setup/leave-types?drawer=application-setup", label: "Leave Types" },
  { key: "/portal/travel-order?drawer=application-setup&type=travel-order", label: "Travel Order Types" },
  { key: "/portal/advances?drawer=application-setup&type=advances", label: "Advances Types" },
];
const premiumSetupChildren = [
  { key: "/subscriptions?drawer=premium-setup&premium=philhealth", label: "PhilHealth" },
  { key: "/subscriptions?drawer=premium-setup&premium=sss", label: "SSS Premium" },
  { key: "/payroll?drawer=premium-setup&premium=withholding-tax", label: "Witholding Tax" },
];
const deductionsEarningsChildren = [
  { key: "/subscriptions?drawer=deductions-earnings&deduction=institution", label: "Deduction Institutions" },
  { key: "/employees?drawer=deductions-earnings&deduction=benefits", label: "Employee Benefits" },
  { key: "/payroll?drawer=deductions-earnings&deduction=employee-deductions", label: "Employee Deductions" },
  { key: "/subscriptions?drawer=deductions-earnings&deduction=pledge", label: "Pledge Types" },
];
const manageFormulaChildren = [
  { key: "/payroll?drawer=manage-formula&formula=report-columns", label: "Report Columns" },
  { key: "/payroll?drawer=manage-formula&formula=report-designer", label: "Report Designer" },
  { key: "/manage-employee/departments?drawer=manage-formula&formula=cost-center", label: "Cost Center" },
];
const billsChildren = [
  { key: "/subscriptions?drawer=bills&bill=per-subscription", label: "Billing per Subscription" },
  { key: "/subscriptions?drawer=bills&bill=history", label: "Billing History" },
];
const applicationApproversChildren = [
  { key: "/users?drawer=application-approvers&approver=assigning", label: "Approver's Assigning" },
  { key: "/roles?drawer=application-approvers&approver=list", label: "Approvers" },
  { key: "/guidelines?drawer=application-approvers&approver=duration", label: "Duration" },
];
const evaluationChildren = [
  { key: "/employees?drawer=evaluation&evaluation=ratings", label: "Ratings" },
  { key: "/manage-employee/guidelines?drawer=evaluation&evaluation=templates", label: "Templates" },
  { key: "/guidelines?drawer=evaluation&evaluation=questions", label: "Questions" },
  { key: "/users?drawer=evaluation&evaluation=evaluator-groups", label: "Evaluator Groups" },
  { key: "/dashboard?drawer=evaluation&evaluation=evaluations", label: "Evaluations" },
  { key: "/roles?drawer=evaluation&evaluation=evaluator-tags", label: "Evaluator Tags" },
];

const drawerSections = [
  { key: "portal-drawer", subtitle: "Portal", title: "Employee Requests", items: portalChildren },
  { key: "user-management", subtitle: "Users", title: "User Management", items: userManagementChildren },
  { key: "manage-employee", subtitle: "Employees", title: "Manage Employee", items: manageEmployeeChildren },
  { key: "schedule-setup", subtitle: "Setup", title: "Schedule Setup", items: scheduleSetupChildren },
  { key: "guidelines-section", subtitle: "Guidelines", title: "Guidelines", items: guidelinesChildren },
  { key: "dtr", subtitle: "DTR", title: "Daily Time Record", items: dtrChildren },
  { key: "ip-address-setup", subtitle: "Network", title: "IP Address Setup", items: ipAddressChildren },
  { key: "administration", subtitle: "Admin", title: "Administration", items: administrationChildren },
  { key: "report", subtitle: "Reports", title: "Report", items: reportChildren },
  { key: "productivity-tools", subtitle: "Tools", title: "Productivity Tools", items: productivityToolsChildren },
  { key: "asset-management", subtitle: "Assets", title: "Asset Management", items: assetManagementChildren },
  { key: "application-setup", subtitle: "Apps", title: "Application Setup", items: applicationSetupChildren },
  { key: "premium-setup", subtitle: "Premium", title: "Premium Setup", items: premiumSetupChildren },
  { key: "deductions-earnings", subtitle: "Compensation", title: "Deductions / Earnings", items: deductionsEarningsChildren },
  { key: "manage-formula", subtitle: "Formula", title: "Manage Formula", items: manageFormulaChildren },
  { key: "bills", subtitle: "Billing", title: "Bills", items: billsChildren },
  { key: "application-approvers", subtitle: "Approvals", title: "Application Approvers", items: applicationApproversChildren },
  { key: "evaluation", subtitle: "Assessment", title: "Evaluation", items: evaluationChildren },
];

const navItems: MenuItem[] = [
  { key: "/dashboard", icon: <DashboardOutlined />, label: <NavLink to="/dashboard">Dashboard</NavLink> },
  {
    key: "portal-drawer",
    icon: <UserOutlined />,
    label: drawerMenuLabel("Employee Portal"),
  },
  {
    key: "user-management",
    icon: <UserOutlined />,
    label: drawerMenuLabel("User Management"),
  },
  {
    key: "manage-employee",
    icon: <TeamOutlined />,
    label: drawerMenuLabel("Manage Employee"),
  },
  {
    key: "schedule-setup",
    icon: <CalendarOutlined />,
    label: drawerMenuLabel("Schedule Setup"),
  },
  {
    key: "guidelines-section",
    icon: <FileTextOutlined />,
    label: drawerMenuLabel("Guidelines"),
  },
  {
    key: "dtr",
    icon: <IdcardOutlined />,
    label: drawerMenuLabel("DTR"),
  },
  {
    key: "/subscriptions",
    icon: <CreditCardOutlined />,
    label: <NavLink to="/subscriptions">Subscriptions</NavLink>,
  },
  {
    key: "/online-in-out",
    icon: <ClockCircleOutlined />,
    label: <NavLink to="/online-in-out">Online In/Out</NavLink>,
  },
  {
    key: "ip-address-setup",
    icon: <CalendarOutlined />,
    label: drawerMenuLabel("I.P Address Setup"),
  },
  {
    key: "administration",
    icon: <SettingOutlined />,
    label: drawerMenuLabel("Administration"),
  },
  {
    key: "report",
    icon: <AuditOutlined />,
    label: drawerMenuLabel("Report"),
  },
  {
    key: "productivity-tools",
    icon: <SolutionOutlined />,
    label: drawerMenuLabel("Productivity Tools"),
  },
  {
    key: "asset-management",
    icon: <AppstoreOutlined />,
    label: drawerMenuLabel("Asset Management"),
  },
  {
    key: "application-setup",
    icon: <FileTextOutlined />,
    label: drawerMenuLabel("Application Setup"),
  },
  {
    key: "premium-setup",
    icon: <BankOutlined />,
    label: drawerMenuLabel("Premium Setup"),
  },
  {
    key: "deductions-earnings",
    icon: <CreditCardOutlined />,
    label: drawerMenuLabel("Deductions / Earnings"),
  },
  {
    key: "manage-formula",
    icon: <AppstoreOutlined />,
    label: drawerMenuLabel("Manage Formula"),
  },
  {
    key: "bills",
    icon: <WalletOutlined />,
    label: drawerMenuLabel("Bills"),
  },
  {
    key: "application-approvers",
    icon: <SafetyCertificateOutlined />,
    label: drawerMenuLabel("Application Approvers"),
  },
  {
    key: "evaluation",
    icon: <AuditOutlined />,
    label: drawerMenuLabel("Evaluation"),
  },
];

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const employees = useHrStore((state) => state.employees ?? []);
  const profile = useHrStore((state) => state.profile ?? { employeeId: "emp-001" });
  const darkMode = useHrStore((state) => Boolean(state.darkMode));
  const toggleDarkMode = useHrStore((state) => state.toggleDarkMode);
  const [collapsed, setCollapsed] = useState(false);
  const [activeDrawerKey, setActiveDrawerKey] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0] || null,
    [employees, profile.employeeId],
  );

  const currentPathWithSearch = `${location.pathname}${location.search}`;

  const activeSectionFromPath =
    drawerSections.find((section) => {
      return section.items.some((item) => item.key === currentPathWithSearch);
    }) ||
    drawerSections.find((section) => {
      return section.items.some((item) => {
        if (item.key.includes("?")) {
          return currentPathWithSearch === item.key;
        }
        return location.pathname.startsWith(item.key);
      });
    }) || null;

  const selectedKey = activeSectionFromPath
    ? activeSectionFromPath.key
    : location.pathname === "/dashboard" && location.search
      ? `${location.pathname}${location.search}`
      : location.pathname;

  useEffect(() => {
    if (collapsed) {
      setActiveDrawerKey(null);
    }
  }, [collapsed]);

  useEffect(() => {
    if (activeSectionFromPath) {
      setActiveDrawerKey(activeSectionFromPath.key);
      return;
    }
    setActiveDrawerKey(null);
  }, [activeSectionFromPath]);

  const activeDrawerSection = drawerSections.find((section) => section.key === activeDrawerKey) || null;

  const getDrawerItemMeta = (key: string, label: string) => {
    const baseKey = key.split("?")[0];
    const map: Record<string, { icon: JSX.Element; hint: string }> = {
      "/portal/leave": { icon: <ScheduleOutlined />, hint: "Time-off request" },
      "/portal/overtime": { icon: <WalletOutlined />, hint: "Extra hours filing" },
      "/portal/undertime": { icon: <AuditOutlined />, hint: "Shift adjustment" },
      "/portal/travel-order": { icon: <SolutionOutlined />, hint: "Travel authorization" },
      "/portal/change-shift": { icon: <UserSwitchOutlined />, hint: "Schedule swap" },
      "/portal/complaint": { icon: <MessageOutlined />, hint: "Case submission" },
      "/portal/advances": { icon: <CreditCardOutlined />, hint: "Cash advance" },
      "/users": { icon: <UserOutlined />, hint: "Accounts list" },
      "/roles": { icon: <SafetyCertificateOutlined />, hint: "Access roles" },
      "/guidelines": { icon: <FileTextOutlined />, hint: "Policy library" },
      "/schedule-setup/public-ip": { icon: <SettingOutlined />, hint: "Trusted networks" },
      "/employees": { icon: <TeamOutlined />, hint: "Employee records" },
      "/periods": { icon: <CalendarOutlined />, hint: "Attendance period" },
      "/payroll": { icon: <WalletOutlined />, hint: "Payroll processing" },
      "/subscriptions": { icon: <CreditCardOutlined />, hint: "Deduction setup" },
      "/deductions": { icon: <CreditCardOutlined />, hint: "Deduction setup" },
      "/daily-time-record": { icon: <NotificationOutlined />, hint: "Attendance review" },
      "/dtr-monitoring": { icon: <NotificationOutlined />, hint: "Attendance review" },
      "/performance-based-record": { icon: <NotificationOutlined />, hint: "Attendance review" },
      "/leave-applications": { icon: <ScheduleOutlined />, hint: "Leave processing" },
      "/advances-applications": { icon: <CreditCardOutlined />, hint: "Advance applications" },
      "/overtime-applications": { icon: <ClockCircleOutlined />, hint: "Overtime applications" },
      "/undertime-applications": { icon: <AuditOutlined />, hint: "Undertime applications" },
      "/travel-order-applications": { icon: <SolutionOutlined />, hint: "Travel order applications" },
      "/change-shift-applications": { icon: <UserSwitchOutlined />, hint: "Schedule change applications" },
      "/change-dayoff-applications": { icon: <CalendarOutlined />, hint: "Dayoff swap applications" },
      "/complaint-applications": { icon: <MessageOutlined />, hint: "Complaint applications" },
      "/admin-settings": { icon: <SettingOutlined />, hint: "System preferences" },
      "/memorandum": { icon: <FileTextOutlined />, hint: "Memo templates" },
      "/offense-sanctions": { icon: <AuditOutlined />, hint: "Policy controls" },
      "/offense-natures": { icon: <AuditOutlined />, hint: "Policy controls" },
      "/offense-levels": { icon: <AuditOutlined />, hint: "Policy controls" },
      "/code-of-conduct-nature": { icon: <SafetyCertificateOutlined />, hint: "Behavior standards" },
      "/asset-types": { icon: <AppstoreOutlined />, hint: "Asset catalog setup" },
      "/location-types": { icon: <CalendarOutlined />, hint: "Asset location mapping" },
      "/brand-types": { icon: <AppstoreOutlined />, hint: "Asset catalog setup" },
      "/model-types": { icon: <AppstoreOutlined />, hint: "Asset catalog setup" },
      "/supplier-types": { icon: <TeamOutlined />, hint: "Vendor setup" },
      "/condition-types": { icon: <AuditOutlined />, hint: "Asset condition rules" },
      "/application-setup/overtime-types": { icon: <ClockCircleOutlined />, hint: "Overtime setup rules" },
      "/application-setup/leave-types": { icon: <ScheduleOutlined />, hint: "Leave classification" },
      "/dtr/posted": { icon: <NotificationOutlined />, hint: "Attendance review" },
      "/dtr/monitoring": { icon: <NotificationOutlined />, hint: "Attendance review" },
      "/dtr/inquiry": { icon: <NotificationOutlined />, hint: "Attendance review" },
    };

    if (map[baseKey]) return map[baseKey];
    if (baseKey.includes("schedule")) return { icon: <CalendarOutlined />, hint: "Configuration" };
    if (baseKey.includes("manage-employee")) return { icon: <TeamOutlined />, hint: "Employee master data" };
    if (baseKey.includes("dashboard")) return { icon: <NotificationOutlined />, hint: "Attendance review" };
    if (label.toLowerCase().includes("report")) return { icon: <FileTextOutlined />, hint: "Generated report view" };
    if (label.toLowerCase().includes("offense")) return { icon: <AuditOutlined />, hint: "Policy controls" };
    if (label.toLowerCase().includes("memorandum")) return { icon: <FileTextOutlined />, hint: "Memo templates" };
    if (label.toLowerCase().includes("conduct")) return { icon: <SafetyCertificateOutlined />, hint: "Behavior standards" };
    if (label.toLowerCase().includes("pms")) return { icon: <TeamOutlined />, hint: "Performance monitoring" };
    if (label.toLowerCase().includes("asset")) return { icon: <AppstoreOutlined />, hint: "Asset catalog setup" };
    if (label.toLowerCase().includes("supplier")) return { icon: <TeamOutlined />, hint: "Vendor setup" };
    if (label.toLowerCase().includes("location")) return { icon: <CalendarOutlined />, hint: "Asset location mapping" };
    if (label.toLowerCase().includes("condition")) return { icon: <AuditOutlined />, hint: "Asset condition rules" };
    if (label.toLowerCase().includes("overtime types")) return { icon: <ClockCircleOutlined />, hint: "Overtime setup rules" };
    if (label.toLowerCase().includes("leave types")) return { icon: <ScheduleOutlined />, hint: "Leave classification" };
    if (label.toLowerCase().includes("travel order")) return { icon: <SolutionOutlined />, hint: "Travel request templates" };
    if (label.toLowerCase().includes("advances types")) return { icon: <CreditCardOutlined />, hint: "Advance request policies" };
    if (label.toLowerCase().includes("philhealth")) return { icon: <BankOutlined />, hint: "Health contribution setup" };
    if (label.toLowerCase().includes("sss")) return { icon: <SafetyCertificateOutlined />, hint: "Social security setup" };
    if (label.toLowerCase().includes("witholding") || label.toLowerCase().includes("withholding")) {
      return { icon: <WalletOutlined />, hint: "Tax deduction setup" };
    }
    if (label.toLowerCase().includes("deduction institution")) return { icon: <CalendarOutlined />, hint: "Institution master list" };
    if (label.toLowerCase().includes("employee benefits")) return { icon: <TeamOutlined />, hint: "Benefit mapping" };
    if (label.toLowerCase().includes("employee deductions")) return { icon: <CreditCardOutlined />, hint: "Deduction entries" };
    if (label.toLowerCase().includes("pledge")) return { icon: <AuditOutlined />, hint: "Pledge category setup" };
    if (label.toLowerCase().includes("report columns")) return { icon: <FileTextOutlined />, hint: "Column definition setup" };
    if (label.toLowerCase().includes("report designer")) return { icon: <SolutionOutlined />, hint: "Report layout builder" };
    if (label.toLowerCase().includes("cost center")) return { icon: <BankOutlined />, hint: "Cost allocation groups" };
    if (label.toLowerCase().includes("billing per subscription")) return { icon: <CreditCardOutlined />, hint: "Subscription invoice rules" };
    if (label.toLowerCase().includes("billing history")) return { icon: <FileTextOutlined />, hint: "Past billing records" };
    if (label.toLowerCase().includes("assigning")) return { icon: <UserSwitchOutlined />, hint: "Assign approval flows" };
    if (label.toLowerCase().includes("approvers")) return { icon: <SafetyCertificateOutlined />, hint: "Approver master list" };
    if (label.toLowerCase().includes("duration")) return { icon: <ClockCircleOutlined />, hint: "Approval timing rules" };
    if (label.toLowerCase().includes("ratings")) return { icon: <AuditOutlined />, hint: "Scoring scales" };
    if (label.toLowerCase().includes("templates")) return { icon: <FileTextOutlined />, hint: "Evaluation form templates" };
    if (label.toLowerCase().includes("questions")) return { icon: <MessageOutlined />, hint: "Question bank" };
    if (label.toLowerCase().includes("evaluator groups")) return { icon: <TeamOutlined />, hint: "Reviewer group setup" };
    if (label.toLowerCase().includes("evaluations")) return { icon: <NotificationOutlined />, hint: "Evaluation cycles" };
    if (label.toLowerCase().includes("evaluator tags")) return { icon: <SafetyCertificateOutlined />, hint: "Evaluator labels" };
    if (label.toLowerCase().includes("setting")) return { icon: <SettingOutlined />, hint: "System preferences" };
    return { icon: <AppstoreOutlined />, hint: `${label} module` };
  };

  return (
    <Layout className="app-frame min-h-screen bg-transparent">
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        breakpoint="lg"
        onBreakpoint={(broken) => setCollapsed(broken)}
        width={220}
        collapsedWidth={72}
        className="app-sider"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[60px] flex-col justify-center border-b border-slate-800 px-3.5 py-2 text-white">
            <div className="mb-0.5 flex items-center gap-2">
              {!collapsed ? <span className="text-[15px] font-semibold tracking-tight">HRMS</span> : null}
            </div>
            {!collapsed ? <p className="mb-0 text-[10px] leading-tight text-slate-400">Human Resource Management System</p> : null}
          </div>

          <div className="border-b border-slate-800 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <Avatar size={collapsed ? 34 : 40} className="!bg-blue-600 !font-semibold">
                {currentEmployee?.avatar || <UserOutlined />}
              </Avatar>
              {!collapsed ? (
                <div className="min-w-0">
                  <p className="mb-1 truncate text-[13px] font-semibold text-white">{currentEmployee?.name || "Employee"}</p>
                  <p className="mb-0 truncate text-[10px] text-slate-400">{currentEmployee?.department || "Team member"}</p>
                </div>
              ) : null}
            </div>
          </div>

          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={({ key }) => {
              const menuKey = String(key);
              const isDrawerKey = drawerSections.some((section) => section.key === menuKey);

              if (isDrawerKey) {
                setActiveDrawerKey((value) => (value === menuKey ? null : menuKey));
                return;
              }

              setActiveDrawerKey(null);
              if (menuKey.startsWith("/")) {
                navigate(menuKey);
              }
            }}
            theme="dark"
            inlineCollapsed={collapsed}
            items={navItems}
            className="app-menu flex-1 !border-0 !bg-transparent px-2 py-3"
          />
        </div>
      </Sider>

      {activeDrawerSection && !collapsed ? (
        <aside
          className="w-[248px] shrink-0 border-r border-slate-800 bg-[#06122e] text-slate-100 shadow-2xl"
        >
          <div className="flex h-full flex-col">
            <div className="h-[60px] border-b border-slate-800 bg-gradient-to-br from-[#102a63] via-[#0f2452] to-[#0a193b] px-3 py-2">
              <div className="flex h-full items-center justify-between gap-2">
                <div>
                  <p className="mb-0 text-[9px] uppercase tracking-[0.18em] text-blue-200/80">{activeDrawerSection.subtitle}</p>
                  <h3 className="mb-0 text-[14px] font-semibold tracking-tight text-white">{activeDrawerSection.title}</h3>
                </div>
                <Button
                  type="text"
                  icon={<CloseOutlined />}
                  onClick={() => setActiveDrawerKey(null)}
                  className="!h-7 !w-7 !rounded-md !border !border-blue-300/25 !bg-white/5 !text-blue-100 hover:!border-blue-200/40 hover:!bg-white/10 hover:!text-white"
                />
              </div>
            </div>

            <div className="mt-1.5 flex-1 space-y-1 overflow-y-auto px-2.5 pb-2.5">
              {activeDrawerSection.items.map((item) => {
                const active = item.key.includes("?")
                  ? `${location.pathname}${location.search}` === item.key
                  : location.pathname.startsWith(item.key);
                const meta = getDrawerItemMeta(item.key, item.label);

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      navigate(item.key);
                    }}
                    className={[
                      "group flex w-full items-center gap-2 rounded-lg border px-2 py-2 text-left transition-all duration-200",
                      active
                        ? "border-blue-400/40 bg-gradient-to-r from-blue-500/20 to-indigo-500/10 shadow-[0_8px_24px_-16px_rgba(59,130,246,0.9)]"
                        : "border-transparent bg-white/[0.04] hover:border-blue-300/20 hover:bg-white/[0.08]",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-[12px]",
                        active
                          ? "border-blue-300/40 bg-blue-500/20 text-blue-100"
                          : "border-slate-700 bg-slate-800/70 text-slate-300 group-hover:text-white",
                      ].join(" ")}
                    >
                      {meta.icon}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className={["block truncate text-[13px] font-medium leading-4", active ? "text-blue-100" : "text-slate-100"].join(" ")}>
                        {item.label}
                      </span>
                      <span className="block truncate text-[10px] leading-4 text-slate-400">{meta.hint}</span>
                    </span>

                    {item.badge ? (
                      <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-sky-500 px-1.5 text-[10px] font-semibold text-white">
                        {item.badge}
                      </span>
                    ) : (
                      <span
                        className={[
                          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition",
                          active
                            ? "bg-blue-400/20 text-blue-100"
                            : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200",
                        ].join(" ")}
                      >
                        <RightCircleFilled className="text-[10px]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      ) : null}

      <Layout className="min-w-0 bg-transparent">
        <Header className="app-header !grid !grid-cols-[minmax(0,1fr)_auto] !items-center !gap-2.5 !px-3 !py-2.5 md:!px-5">
          <div className="flex min-w-0 items-center gap-2.5 overflow-hidden">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((value) => !value)}
              className="!h-9 !w-9 !shrink-0 !rounded-md !border !border-slate-300 !text-slate-600 hover:!border-slate-400 hover:!text-slate-900"
            />
            <div className="min-w-0">
              <p className="mb-0 truncate text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">Workspace</p>
              <h2 className="mb-0 truncate text-[17px] font-semibold leading-none text-slate-900">People Operations</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <Search
              placeholder="Search"
              allowClear
              className="hidden w-[210px] xl:block"
            />
            <Button
              type="text"
              onClick={toggleDarkMode}
              icon={darkMode ? <SunOutlined /> : <MoonOutlined />}
              className="!flex !h-9 !w-9 !items-center !justify-center !rounded-md !border !border-slate-300 !text-slate-600 hover:!border-slate-400 hover:!text-slate-900"
            />
            <Button icon={<LogoutOutlined />} className="!h-9 !rounded-md !border !border-slate-300 !px-3.5 !font-medium !text-slate-700 hover:!border-slate-400 hover:!text-slate-900">
              Sign out
            </Button>
          </div>
        </Header>

        <Content className="app-content-shell px-3 pt-4 pb-4 md:px-4">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
