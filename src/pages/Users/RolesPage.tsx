import { PlusOutlined, SafetyCertificateOutlined, TeamOutlined, UserSwitchOutlined } from "@ant-design/icons";
import { Button, Input, Select, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const roleCatalog = [
  {
    key: "employee",
    name: "employee",
    category: "Core Access",
    assignedUsers: 318,
    status: "Active",
    description: "Default access for employee self-service and portal requests.",
    access: ["Profile", "Leave", "Overtime", "Undertime", "Travel Order"],
  },
  {
    key: "department-head",
    name: "Department/Area Head",
    category: "Approvals",
    assignedUsers: 16,
    status: "Active",
    description: "Reviews team requests and approves department-level submissions.",
    access: ["Approvals", "Employee Portal", "Reports"],
  },
  {
    key: "hr-payroll-master",
    name: "HR/Payroll Master",
    category: "HR Operations",
    assignedUsers: 4,
    status: "Active",
    description: "Maintains employee records and final payroll processing controls.",
    access: ["Users", "Payroll", "Employees", "Reports"],
  },
  {
    key: "hr-manager",
    name: "HR MANAGER",
    category: "HR Operations",
    assignedUsers: 3,
    status: "Active",
    description: "Oversees policy, employee data, approvals, and workforce compliance.",
    access: ["Users", "Employees", "Guidelines", "DTR"],
  },
  {
    key: "accounting",
    name: "Accounting",
    category: "Finance",
    assignedUsers: 5,
    status: "Active",
    description: "Handles payroll outputs, financial review, and accounting visibility.",
    access: ["Payroll", "Reports"],
  },
  {
    key: "client-admin",
    name: "client.administrator",
    category: "System",
    assignedUsers: 1,
    status: "Restricted",
    description: "Highest-level client administration role with broad system access.",
    access: ["Users", "Roles", "Settings", "Reports"],
  },
  {
    key: "manager-approval-only",
    name: "MANAGER APPROVAL ONLY",
    category: "Approvals",
    assignedUsers: 7,
    status: "Active",
    description: "Focused role for approval queues without broader admin maintenance.",
    access: ["Approvals"],
  },
  {
    key: "reports-generator",
    name: "reports.generator",
    category: "Reports",
    assignedUsers: 6,
    status: "Active",
    description: "Can generate and export operational and payroll reports.",
    access: ["Reports"],
  },
  {
    key: "time-keeper",
    name: "time.keeper",
    category: "Attendance",
    assignedUsers: 8,
    status: "Active",
    description: "Supports attendance validation, DTR review, and time corrections.",
    access: ["DTR", "Attendance", "Online In/Out"],
  },
];

const categoryColors = {
  "Core Access": "volcano",
  Approvals: "cyan",
  "HR Operations": "purple",
  Finance: "gold",
  System: "red",
  Reports: "blue",
  Attendance: "green",
};

const statusColors = {
  Active: "success",
  Restricted: "warning",
  Draft: "default",
};

const accessColumns = [
  { key: "portal", label: "Employee Portal" },
  { key: "users", label: "Users" },
  { key: "roles", label: "Roles" },
  { key: "employees", label: "Employees" },
  { key: "payroll", label: "Payroll" },
  { key: "reports", label: "Reports" },
  { key: "approvals", label: "Approvals" },
];

export default function RolesPage() {
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const filteredRoles = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return roleCatalog;

    return roleCatalog.filter((role) =>
      [role.name, role.category, role.description, role.access.join(" ")].join(" ").toLowerCase().includes(term),
    );
  }, [search]);

  const summary = useMemo(() => {
    const totalAssignments = roleCatalog.reduce((sum, role) => sum + role.assignedUsers, 0);
    return {
      totalRoles: roleCatalog.length,
      activeRoles: roleCatalog.filter((role) => role.status === "Active").length,
      protectedRoles: roleCatalog.filter((role) => role.category === "System").length,
      totalAssignments,
    };
  }, []);

  const columns = [
    {
      title: "Role Name",
      dataIndex: "name",
      render: (value, record) => (
        <div>
          <div className="font-medium text-slate-900">{value}</div>
          <div className="text-xs text-slate-500">{record.description}</div>
        </div>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      render: (value) => <Tag color={categoryColors[value] || "default"} className="!rounded-sm">{value}</Tag>,
    },
    {
      title: "Assigned Users",
      dataIndex: "assignedUsers",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value) => <Tag color={statusColors[value] || "default"} className="!rounded-sm">{value}</Tag>,
    },
    {
      title: "Key Access",
      dataIndex: "access",
      render: (access) => (
        <div className="flex flex-wrap gap-2">
          {access.map((item) => (
            <Tag key={item} className="!m-0 !rounded-sm !border-slate-200 !bg-slate-50 !text-slate-700">{item}</Tag>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Roles" current="List" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={<SafetyCertificateOutlined />} label="Total Roles" value={summary.totalRoles} note="Configured permission groups" />
        <SummaryCard icon={<UserSwitchOutlined />} label="Active Roles" value={summary.activeRoles} note="Available for assignment" />
        <SummaryCard icon={<TeamOutlined />} label="Protected Roles" value={summary.protectedRoles} note="High-control system roles" />
        <SummaryCard icon={<SafetyCertificateOutlined />} label="Assignments" value={summary.totalAssignments} note="Current user-role mappings" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/roles/new")} className="!bg-sky-600 hover:!bg-sky-700">
            Add New Role
          </Button>
        </div>

        <div className="px-5 py-5">
          <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Show</span>
              <Select
                value={pageSize}
                onChange={setPageSize}
                options={[10, 25, 50].map((value) => ({ value, label: value }))}
                className="w-[74px]"
              />
              <span>entries</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Search:</span>
              <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
      </div>
          </div>

          <Table
            rowKey="key"
            dataSource={filteredRoles}
            columns={columns}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: 1180 }} />
      </div>
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="mb-1 text-lg font-medium text-slate-900">Access Matrix</h2>
            <p className="mb-0 text-sm text-slate-500">A quick starter view of which roles are intended to touch each major module.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-3 py-3 font-semibold">Role</th>
                {accessColumns.map((column) => (
                  <th key={column.key} className="px-3 py-3 font-semibold">{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {roleCatalog.slice(0, 6).map((role) => (
                <tr key={role.key} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-3 py-3 font-medium text-slate-900">{role.name}</td>
                  {accessColumns.map((column) => {
                    const hasAccess = role.access.some((item) => item.toLowerCase().includes(column.label.toLowerCase()) || column.label.toLowerCase().includes(item.toLowerCase()));
                    return (
                      <td key={column.key} className="px-3 py-3">
                        <span className={`inline-flex rounded-sm px-2 py-1 text-xs font-semibold ${hasAccess ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                          {hasAccess ? "Allowed" : "Limited"}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, note }) {
  return (
    <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white p-5 shadow-sm">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-blue-700">
        {icon}
      </div>
      <div className="text-2xl font-semibold text-slate-900">{value}</div>
      <div className="mt-1 text-sm font-medium text-slate-700">{label}</div>
      <div className="mt-1 text-xs text-slate-500">{note}</div>
    </div>
  );
}
