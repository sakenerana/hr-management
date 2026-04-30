import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input, Select, Table, Tag, Tabs } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const roleCatalog = [
  {
    key: "department-head",
    role: "Department/Area Head",
    permissions: ["Approve Leave", "Create Leave", "List leave applications", "Create Overtime", "List undertime applications"],
  },
  {
    key: "hr-payroll-master",
    role: "HR/Payroll Master",
    permissions: ["Create Employee", "Edit Employee", "Update Employee", "Search Employees", "Approve Advances", "Create Advances"],
  },
  {
    key: "hr-manager",
    role: "HR MANAGER",
    permissions: ["Approve Leave", "Create Leave", "List leave applications", "Create Overtime", "Create Undertime"],
  },
];

const permissionColors = ["green", "blue", "orange", "cyan", "gold", "purple", "red", "geekblue"];

type ApprovalRow = {
  key: string;
  department: string;
  branch: string;
  status: string;
};

export default function UsersNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [approvalRows, setApprovalRows] = useState<ApprovalRow[]>([]);
  const [department, setDepartment] = useState("Admin");
  const [branch, setBranch] = useState("Bacolod");
  const [selectedRoleKeys, setSelectedRoleKeys] = useState<string[]>([]);

  const roleData = useMemo(
    () => roleCatalog.map((item) => ({ ...item, checked: selectedRoleKeys.includes(item.key) })),
    [selectedRoleKeys],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Users" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Users</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <Tabs
              defaultActiveKey="setup"
              items={[
                {
                  key: "setup",
                  label: "Setup",
                  children: (
                    <Form
                      form={form}
                      layout="vertical"
                      className="mt-2"
                      onFinish={() => {
                        message.success("User created");
                        navigate("/users");
                      }}
                    >
                      <Form.Item name="firstName" rules={[{ required: true, message: "Required" }]}>
                        <Input placeholder="First Name" />
                      </Form.Item>
                      <Form.Item name="lastName" rules={[{ required: true, message: "Required" }]}>
                        <Input placeholder="Last Name" />
                      </Form.Item>
                      <Form.Item name="username" rules={[{ required: true, message: "Required" }]}>
                        <Input placeholder="Username" />
                      </Form.Item>
                      <Form.Item name="password" rules={[{ required: true, message: "Required" }]}>
                        <Input.Password placeholder="Password" />
                      </Form.Item>
                      <Form.Item name="confirmPassword" rules={[{ required: true, message: "Required" }]}>
                        <Input.Password placeholder="Confirm Password" />
                      </Form.Item>
                      <Form.Item name="status" initialValue="Active">
                        <Select options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]} />
                      </Form.Item>

                      <p className="mb-3 text-[18px] font-normal text-slate-700">
                        Allow user to approve employee filed applications by branch/department?
                      </p>

                      <div className="mb-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                        <Select value={department} onChange={setDepartment} options={[{ value: "Admin", label: "Admin" }, { value: "HR", label: "HR" }]} />
                        <Select value={branch} onChange={setBranch} options={[{ value: "Bacolod", label: "Bacolod" }, { value: "Cebu", label: "Cebu" }]} />
                        <Button
                          icon={<PlusOutlined />}
                          className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white"
                          onClick={() => {
                            const key = `${department}-${branch}`;
                            if (approvalRows.some((row) => row.key === key)) return;
                            setApprovalRows((prev) => [...prev, { key, department, branch, status: "Active" }]);
                          }}
                        >
                          Add
                        </Button>
                      </div>

                      <Table
                        rowKey="key"
                        size="small"
                        className="mb-3"
                        dataSource={approvalRows}
                        pagination={false}
                        columns={[
                          { title: "Department", dataIndex: "department" },
                          { title: "Branch", dataIndex: "branch" },
                          { title: "Status", dataIndex: "status" },
                          {
                            title: "Action",
                            width: 80,
                            render: (_, record) => (
                              <Button
                                danger
                                type="text"
                                icon={<DeleteOutlined />}
                                onClick={() => setApprovalRows((prev) => prev.filter((row) => row.key !== record.key))}
                              />
                            ),
                          },
                        ]}
                      />

                      <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                        <Button
                          htmlType="submit"
                          className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
                        >
                          Save
                        </Button>
                        <Button danger className="!rounded-sm" onClick={() => navigate("/users")}>
                          Cancel
                        </Button>
                      </div>
                    </Form>
                  ),
                },
                {
                  key: "biometric",
                  label: "Biometric Info",
                  children: <p className="mb-0 mt-3 text-sm text-slate-500">Biometric details can be configured after user creation.</p>,
                },
              ]}
            />
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Assigned Roles</h2>
          </div>

          <div className="px-4 py-4">
            <Table
              rowKey="key"
              size="small"
              dataSource={roleData}
              pagination={false}
              columns={[
                {
                  title: <Checkbox />,
                  width: 48,
                  render: (_, record) => (
                    <Checkbox
                      checked={selectedRoleKeys.includes(record.key)}
                      onChange={(event) => {
                        if (event.target.checked) {
                          setSelectedRoleKeys((prev) => [...prev, record.key]);
                        } else {
                          setSelectedRoleKeys((prev) => prev.filter((key) => key !== record.key));
                        }
                      }}
                    />
                  ),
                },
                { title: "Role", dataIndex: "role", width: 220 },
                {
                  title: "Permissions",
                  dataIndex: "permissions",
                  render: (permissions: string[]) => (
                    <div className="flex flex-wrap gap-1.5">
                      {permissions.map((item, index) => (
                        <Tag key={item} color={permissionColors[index % permissionColors.length]} className="!m-0 !rounded-sm !text-[11px]">
                          {item}
                        </Tag>
                      ))}
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
