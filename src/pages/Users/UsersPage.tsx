import { PlusOutlined } from "@ant-design/icons";
import { Button, Input, Select, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

const roleColors = {
  employee: "volcano",
  "Department/Area Head": "cyan",
  "HR/Payroll Master": "gold",
  "HR MANAGER": "orange",
  Accounting: "geekblue",
  "client.administrator": "blue",
  "MANAGER APPROVAL ONLY": "green",
  "reports.generator": "lime",
  "time.keeper": "purple",
  "admin.manager": "magenta",
  "can.verify.payroll.summary": "processing",
  "can.post.payroll.summary": "success",
};

const seededUsers = [
  { key: "09954743874", username: "09954743874", name: "MAPUTOL, JEAN", roles: ["employee"] },
  { key: "26rolando", username: "26rolando", name: "GEGANZO, ROLAND", roles: ["employee"] },
  { key: "aaguilar", username: "aaguilar", name: "AGUILAR, AILEEN CARLA", roles: ["employee"] },
  { key: "abisonm", username: "abisonm", name: "ABISON, MOAMAR", roles: ["employee"] },
  { key: "abpasigna", username: "abpasigna", name: "PASIGNA, ARNIEL", roles: [] },
  { key: "acdlogarta", username: "acdlogarta", name: "LOGARTA, ASTRA CHEZKA", roles: ["employee"] },
  { key: "acolcol", username: "acolcol", name: "COLCOL, ARLENE", roles: ["employee"] },
  { key: "acutim", username: "acutim", name: "ACUTIM, FANNY", roles: ["employee"] },
  { key: "aczolata", username: "ACZOLETA", name: "ZOLETA, ALWIN", roles: ["employee"] },
  {
    key: "adctan",
    username: "adctan",
    name: "TAN, ALVIN",
    roles: [
      "employee",
      "Department/Area Head",
      "HR/Payroll Master",
      "HR MANAGER",
      "Accounting",
      "client.administrator",
      "MANAGER APPROVAL ONLY",
      "reports.generator",
      "time.keeper",
      "admin.manager",
      "can.verify.payroll.summary",
      "can.post.payroll.summary",
    ],
  },
];

export default function UsersPage() {
  const navigate = useNavigate();
  const employees = useHrStore((state) => state.employees);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const dataSource = useMemo(() => {
    const dynamicUsers = employees.map((employee, index) => ({
      key: employee.id,
      username: employee.email?.split("@")[0] || employee.id,
      name: String(employee.name || "").toUpperCase(),
      roles: [index === 0 ? "employee" : employee.department === "Human Resources" ? "HR MANAGER" : "employee"],
    }));

    const merged = [...seededUsers];

    dynamicUsers.forEach((user) => {
      if (!merged.some((item) => item.username === user.username)) {
        merged.push(user);
      }
    });

    const term = search.trim().toLowerCase();

    return merged.filter((user) => {
      if (!term) return true;
      return [user.username, user.name, user.roles.join(" ")].join(" ").toLowerCase().includes(term);
    });
  }, [employees, search]);

  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Roles",
      dataIndex: "roles",
      render: (roles) => (
        <div className="flex flex-wrap gap-2">
          {roles.length ? roles.map((role) => (
            <Tag key={role} color={roleColors[role] || "default"} className="!m-0 !rounded-sm !px-2 !py-[2px] !text-[12px] !font-semibold">
              {role}
            </Tag>
          )) : <span className="text-slate-400">-</span>}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Users" current="List" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/users/new")} className="!bg-sky-600 hover:!bg-sky-700">
            Add New User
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
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-[200px]" />
      </div>
          </div>

          <Table
            rowKey="key"
            dataSource={dataSource}
            columns={columns}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: 1040 }} />
      </div>
      </div>
    </div>
  );
}
