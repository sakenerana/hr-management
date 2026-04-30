import { App, Button, Checkbox, Form, Input, Select, Switch, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const moduleCatalog = [
  { key: "dashboard", label: "Dashboard", group: "Core" },
  { key: "employee-portal", label: "Employee Portal", group: "Core" },
  { key: "users", label: "Users", group: "Admin" },
  { key: "roles", label: "Roles", group: "Admin" },
  { key: "employees", label: "Employees", group: "HR" },
  { key: "attendance", label: "Attendance", group: "Timekeeping" },
  { key: "dtr", label: "DTR", group: "Timekeeping" },
  { key: "payroll", label: "Payroll", group: "Finance" },
  { key: "reports", label: "Reports", group: "Analytics" },
  { key: "settings", label: "Settings", group: "System" },
];

const permissionTemplates = {
  "Employee Self-Service": ["View Profile", "Apply Leave", "Create Overtime", "Create Undertime", "Create Travel Order"],
  "Manager Approval": ["Approve Leave", "Approve Overtime", "Approve Undertime", "Approve Travel Order", "View Team Requests"],
  "HR Operations": ["Create Employee", "Edit Employee", "Assign Schedule", "Manage Leave Types", "Manage Shifts"],
  "Payroll Access": ["View Payroll", "Generate Payroll", "Verify Payroll Summary", "Post Payroll Summary", "View Deductions"],
};

const groupColors = {
  Core: "blue",
  Admin: "purple",
  HR: "green",
  Timekeeping: "orange",
  Finance: "gold",
  Analytics: "cyan",
  System: "red",
};

export default function RolesNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [selectedModules, setSelectedModules] = useState<string[]>(["dashboard", "employee-portal"]);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [activeTemplate, setActiveTemplate] = useState<keyof typeof permissionTemplates>("Employee Self-Service");

  const permissionOptions = useMemo(
    () => permissionTemplates[activeTemplate],
    [activeTemplate],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Roles" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Role Setup</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <Form
              form={form}
              layout="vertical"
              initialValues={{
                category: "Core Access",
                status: "Active",
                requiresApproval: false,
                visibleInPortal: true,
              }}
              onFinish={(values) => {
                if (!selectedModules.length) {
                  message.warning("Select at least one module");
                  return;
                }
                if (!selectedPermissions.length) {
                  message.warning("Select at least one permission");
                  return;
                }

                message.success(`Role "${values.name}" created`);
                navigate("/roles");
              }}
            >
              <Form.Item name="name" label="Role Name" rules={[{ required: true, message: "Role name is required" }]}>
                <Input placeholder="e.g., Operations Supervisor" />
              </Form.Item>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                  <Select
                    options={[
                      { value: "Core Access", label: "Core Access" },
                      { value: "Approvals", label: "Approvals" },
                      { value: "HR Operations", label: "HR Operations" },
                      { value: "Finance", label: "Finance" },
                      { value: "System", label: "System" },
                    ]}
                  />
                </Form.Item>
                <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                  <Select options={[{ value: "Active", label: "Active" }, { value: "Restricted", label: "Restricted" }, { value: "Draft", label: "Draft" }]} />
                </Form.Item>
              </div>

              <Form.Item name="description" label="Description" rules={[{ required: true, message: "Description is required" }]}>
                <Input.TextArea rows={4} placeholder="Describe the purpose and scope of this role..." />
              </Form.Item>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="requiresApproval" label="Requires Approval" valuePropName="checked">
                  <Switch />
                </Form.Item>
                <Form.Item name="visibleInPortal" label="Visible In Portal" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                <Button
                  htmlType="submit"
                  className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
                >
                  Save
                </Button>
                <Button danger className="!rounded-sm" onClick={() => navigate("/roles")}>
                  Cancel
                </Button>
              </div>
            </Form>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Access Designer</h2>
          </div>

          <div className="space-y-4 px-4 py-4">
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">Modules</p>
              <Table
                rowKey="key"
                size="small"
                dataSource={moduleCatalog}
                pagination={false}
                columns={[
                  {
                    title: "",
                    width: 46,
                    render: (_, record) => (
                      <Checkbox
                        checked={selectedModules.includes(record.key)}
                        onChange={(event) => {
                          if (event.target.checked) {
                            setSelectedModules((prev) => [...prev, record.key]);
                          } else {
                            setSelectedModules((prev) => prev.filter((key) => key !== record.key));
                          }
                        }}
                      />
                    ),
                  },
                  { title: "Module", dataIndex: "label" },
                  {
                    title: "Group",
                    dataIndex: "group",
                    render: (group) => <Tag color={groupColors[group] || "default"} className="!rounded-sm">{group}</Tag>,
                  },
                ]}
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">Permission Template</p>
              <Select
                value={activeTemplate}
                onChange={(value) => {
                  setActiveTemplate(value);
                  setSelectedPermissions([]);
                }}
                className="w-full"
                options={Object.keys(permissionTemplates).map((item) => ({ value: item, label: item }))}
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">Permissions</p>
              <div className="grid grid-cols-1 gap-2">
                {permissionOptions.map((permission) => (
                  <label key={permission} className="inline-flex items-center gap-2 rounded-sm border border-slate-200 px-3 py-2 text-sm">
                    <Checkbox
                      checked={selectedPermissions.includes(permission)}
                      onChange={(event) => {
                        if (event.target.checked) {
                          setSelectedPermissions((prev) => [...prev, permission]);
                        } else {
                          setSelectedPermissions((prev) => prev.filter((item) => item !== permission));
                        }
                      }}
                    />
                    <span>{permission}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
