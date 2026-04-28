import {
  AppstoreOutlined,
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
  { key: "/dashboard?dtr=posted", label: "Posted" },
  { key: "/dashboard?dtr=monitoring", label: "Monitoring" },
  { key: "/dashboard?dtr=inquiry", label: "Inquiry" },
];
const ipAddressChildren = [
  { key: "/schedule-setup/public-ip", label: "Public IP Address" },
];

const drawerSections = [
  { key: "portal-drawer", subtitle: "Portal", title: "Employee Requests", items: portalChildren },
  { key: "user-management", subtitle: "Users", title: "User Management", items: userManagementChildren },
  { key: "manage-employee", subtitle: "Employees", title: "Manage Employee", items: manageEmployeeChildren },
  { key: "schedule-setup", subtitle: "Setup", title: "Schedule Setup", items: scheduleSetupChildren },
  { key: "guidelines-section", subtitle: "Guidelines", title: "Guidelines", items: guidelinesChildren },
  { key: "dtr", subtitle: "DTR", title: "Daily Time Record", items: dtrChildren },
  { key: "ip-address-setup", subtitle: "Network", title: "IP Address Setup", items: ipAddressChildren },
];

const navItems: MenuItem[] = [
  { key: "/dashboard", icon: <DashboardOutlined />, label: <NavLink to="/dashboard">Dashboard</NavLink> },
  {
    key: "portal-drawer",
    icon: <UserOutlined />,
    label: "Employee Portal",
  },
  {
    key: "user-management",
    icon: <UserOutlined />,
    label: "User Management",
  },
  {
    key: "manage-employee",
    icon: <TeamOutlined />,
    label: "Manage Employee",
  },
  {
    key: "schedule-setup",
    icon: <CalendarOutlined />,
    label: "Schedule Setup",
  },
  {
    key: "guidelines-section",
    icon: <FileTextOutlined />,
    label: "Guidelines",
  },
  {
    key: "dtr",
    icon: <IdcardOutlined />,
    label: "DTR",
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
    label: "I.P Address Setup",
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

  const activeSectionFromPath =
    drawerSections.find((section) => {
      return section.items.some((item) => {
        if (item.key.includes("?")) {
          return `${location.pathname}${location.search}` === item.key;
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
    };

    if (map[key]) return map[key];
    if (key.includes("schedule")) return { icon: <CalendarOutlined />, hint: "Configuration" };
    if (key.includes("manage-employee")) return { icon: <TeamOutlined />, hint: "Employee master data" };
    if (key.includes("dashboard?dtr")) return { icon: <NotificationOutlined />, hint: "Attendance review" };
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








