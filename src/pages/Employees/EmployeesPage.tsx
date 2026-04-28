import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  PlusOutlined,
  SearchOutlined,
  UploadOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Input, Popconfirm, Select, Space, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";
import EmployeeFormModal from "./EmployeeFormModal";

const statusOptions = ["All", "Active", "Inactive", "On Leave"];
const pageSizeOptions = [10, 25, 50];

function formatEmployeeCode(value: string) {
  const digits = value.replace(/\D/g, "");
  if (!digits) return value;
  return digits.padStart(5, "0");
}

function formatRate(value: number) {
  return Number(value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderLegacyStatus(status: string) {
  const label = status === "Active" ? "Regular" : "Probationary";
  return (
    <Tag className="!rounded-sm !border-0 !bg-amber-500 !px-2 !py-0.5 !text-[12px] !font-semibold !text-white">
      {label}
    </Tag>
  );
}

export default function EmployeesPage() {
  const { message } = App.useApp();
  const employees = useHrStore((state: any) => state.employees as any[]);
  const payroll = useHrStore((state: any) => state.payroll as any[]);
  const addEmployee = useHrStore((state) => state.addEmployee);
  const updateEmployee = useHrStore((state) => state.updateEmployee);
  const deleteEmployee = useHrStore((state) => state.deleteEmployee);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);

  const rows = useMemo(
    () =>
      employees.map((employee) => {
        const payrollRecord = payroll.find((item) => item.employeeId === employee.id);
        return {
          ...employee,
          rate: payrollRecord?.salary || 0,
        };
      }),
    [employees, payroll],
  );

  const filteredEmployees = useMemo(
    () =>
      rows.filter((employee) => {
        const matchesSearch = [employee.id, employee.name, employee.position]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus = statusFilter === "All" || employee.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [rows, search, statusFilter],
  );

  const handleSubmit = (values) => {
    const payload = {
      ...values,
      avatar: values.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    if (editingEmployee) {
      updateEmployee(editingEmployee.id, payload);
      message.success("Employee updated");
    } else {
      addEmployee(payload);
      message.success("Employee added");
    }

    setEditingEmployee(null);
    setModalOpen(false);
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Employees" />
      </div>

      <div className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <h1 className="mb-0 flex items-center gap-2 text-[24px] font-normal text-slate-900">
          <UserOutlined className="text-[20px]" />
          <span className="text-[24px]">Employees</span>
        </h1>
        <Space wrap>
          <Button icon={<DownloadOutlined />} className="!rounded-sm !bg-sky-500 !text-white hover:!bg-sky-600 hover:!text-white" onClick={() => message.info("Employee format download is not connected yet.")}>
            Download Employee Format
          </Button>
          <Button icon={<UploadOutlined />} className="!rounded-sm !bg-amber-500 !text-white hover:!bg-amber-600 hover:!text-white" onClick={() => message.info("Upload workflow is not connected yet.")}>
            Upload New Employee
          </Button>
          <Button type="primary" icon={<PlusOutlined />} className="!rounded-sm !bg-emerald-600 hover:!bg-emerald-700" onClick={() => setModalOpen(true)}>
            Add New Employee
          </Button>
        </Space>
      </div>

        <div className="px-4 py-4">
        <div className="mb-3 grid gap-3 lg:grid-cols-[auto_1fr_auto_auto] lg:items-center">
          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Show</span>
            <Select
              value={pageSize}
              onChange={setPageSize}
              options={pageSizeOptions.map((value) => ({ value, label: value }))}
              className="w-[82px]"
            />
            <span>entries</span>
          </div>

          <div />

          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Status:</span>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              options={statusOptions.map((item) => ({ value: item, label: item }))}
              className="w-[205px]"
            />
          </div>

          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Search:</span>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              allowClear
              prefix={<SearchOutlined />}
              className="w-[200px]"
            />
          </div>
        </div>

        <Table
          rowKey="id"
          size="small"
          dataSource={filteredEmployees}
          pagination={{ pageSize, position: ["bottomRight"] }}
          scroll={{ x: 1080 }}
          columns={[
            {
              title: "",
              dataIndex: "avatar",
              width: 72,
              render: () => (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-400">
                  <UserOutlined />
                </span>
              ),
            },
            {
              title: "Employee ID",
              dataIndex: "id",
              width: 150,
              sorter: (a, b) => String(a.id).localeCompare(String(b.id)),
              render: (value) => formatEmployeeCode(String(value)),
            },
            {
              title: "Employee Name",
              dataIndex: "name",
              width: 260,
              sorter: (a, b) => String(a.name).localeCompare(String(b.name)),
              render: (value) => <span className="text-blue-600">{value}</span>,
            },
            {
              title: "Position",
              dataIndex: "position",
              width: 180,
              sorter: (a, b) => String(a.position).localeCompare(String(b.position)),
            },
            {
              title: "Rate",
              dataIndex: "rate",
              align: "right",
              width: 130,
              sorter: (a, b) => Number(a.rate) - Number(b.rate),
              render: (value) => formatRate(Number(value)),
            },
            {
              title: "Status",
              dataIndex: "status",
              width: 160,
              render: (value) => renderLegacyStatus(String(value)),
            },
            {
              title: "Actions",
              key: "actions",
              width: 130,
              render: (_, record) => (
                <Space>
                  <Button
                    icon={<EditOutlined />}
                    onClick={() => {
                      setEditingEmployee(record);
                      setModalOpen(true);
                    }}
                  />
                  <Popconfirm
                    title="Delete employee?"
                    description="This will also remove related mock records."
                    onConfirm={() => {
                      deleteEmployee(record.id);
                      message.success("Employee deleted");
                    }}
                  >
                    <Button danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </div>

        <EmployeeFormModal
          open={modalOpen}
          initialValues={editingEmployee}
          onCancel={() => {
            setModalOpen(false);
            setEditingEmployee(null);
          }}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
