import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { App, Button, Input, Popconfirm, Select, Space, Table } from "antd";
import { useMemo, useState } from "react";
import PageIntro from "../../components/PageIntro";
import StatusTag from "../../components/StatusTag";
import { departments } from "../../data/mockData";
import { useHrStore } from "../../store/hrStore";
import EmployeeFormModal from "./EmployeeFormModal";

export default function EmployeesPage() {
  const { message } = App.useApp();
  const employees = useHrStore((state: any) => state.employees as any[]);
  const addEmployee = useHrStore((state) => state.addEmployee);
  const updateEmployee = useHrStore((state) => state.updateEmployee);
  const deleteEmployee = useHrStore((state) => state.deleteEmployee);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);

  const filteredEmployees = useMemo(
    () =>
      employees.filter((employee) => {
        const matchesSearch = [employee.name, employee.email, employee.position]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesDepartment = department === "All" || employee.department === department;
        return matchesSearch && matchesDepartment;
      }),
    [department, employees, search],
  );

  const handleSubmit = (values) => {
    const payload = {
      ...values,
      avatar: values.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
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
    <div>
      <PageIntro
        title="Employee Management"
        description="Manage employee records, filter by department, and maintain a clean roster."
        action={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Add Employee
          </Button>
        }
      />

      <div className="panel-surface p-4 md:p-6">
        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="Search by name, email, or position"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Select
            value={department}
            onChange={setDepartment}
            options={["All", ...departments].map((item) => ({ value: item, label: item }))}
            className="min-w-[220px]" />
      </div>

        <Table
          rowKey="id"
          pagination={{ pageSize: 6 }}
          dataSource={filteredEmployees}
          columns={[
            { title: "Name", dataIndex: "name" },
            { title: "Email", dataIndex: "email" },
            { title: "Department", dataIndex: "department" },
            { title: "Position", dataIndex: "position" },
            {
              title: "Status",
              dataIndex: "status",
              render: (status) => <StatusTag value={status} />
            },
            {
              title: "Actions",
              key: "actions",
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
              )
            }
          ]} />
      </div>

      <EmployeeFormModal
        open={modalOpen}
        initialValues={editingEmployee}
        onCancel={() => {
          setModalOpen(false);
          setEditingEmployee(null);
        }}
        onSubmit={handleSubmit} />
      </div>
  );
}
