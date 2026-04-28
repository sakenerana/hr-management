import { App, Button, Checkbox, InputNumber, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialItems = [
  {
    key: "1",
    employeeStatus: "Probationary",
    payFrequency: "Semi-Monthly",
    workingDays: 13,
    dailyWorkHours: 8,
    status: "Active",
    addToDtrWorkHours: true,
    computeDaily: true,
  },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

const employeeStatusOptions = [
  { value: "Trainee", label: "Trainee" },
  { value: "Probationary", label: "Probationary" },
  { value: "Regular", label: "Regular" },
  { value: "Casual", label: "Casual" },
];

const payFrequencyOptions = [
  { value: "Daily", label: "Daily" },
  { value: "Monthly", label: "Monthly" },
  { value: "Semi-Monthly", label: "Semi-Monthly" },
];

const statusOptions = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

export default function EmployeeStatusEtcPage() {
  const { message } = App.useApp();
  const [items, setItems] = useState(initialItems);
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    employeeStatus: "Trainee",
    payFrequency: "Daily",
    workingDays: null,
    dailyWorkHours: null,
    status: "Active",
    addToDtrWorkHours: false,
    computeDaily: false,
  });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const columns = [
    {
      title: "Employee Status",
      dataIndex: "employeeStatus",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Pay Frequency",
      dataIndex: "payFrequency",
    },
    {
      title: "Working Days",
      dataIndex: "workingDays",
    },
    {
      title: "Daily Workhours",
      dataIndex: "dailyWorkHours",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.employeeStatus || !form.payFrequency || !form.workingDays || !form.dailyWorkHours) {
      message.warning("Please complete the employee status setup form.");
      return;
    }

    setItems((current) => [
      {
        key: `${Date.now()}`,
        ...form,
      },
      ...current,
    ]);

    setForm({
      employeeStatus: "Trainee",
      payFrequency: "Daily",
      workingDays: null,
      dailyWorkHours: null,
      status: "Active",
      addToDtrWorkHours: false,
      computeDaily: false,
    });
    message.success("Employee status setup saved.");
  };

  const handleCancel = () => {
    setForm({
      employeeStatus: "Trainee",
      payFrequency: "Daily",
      workingDays: null,
      dailyWorkHours: null,
      status: "Active",
      addToDtrWorkHours: false,
      computeDaily: false,
    });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Manage Employee" current="Employee Status etc." />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Select value={form.employeeStatus} onChange={(value) => handleChange("employeeStatus", value)} options={employeeStatusOptions} className="w-full" />
            <Select value={form.payFrequency} onChange={(value) => handleChange("payFrequency", value)} options={payFrequencyOptions} className="w-full" />
            <InputNumber placeholder="No. of Working Days" value={form.workingDays} onChange={(value) => handleChange("workingDays", value)} className="!w-full !rounded-sm" min={0} />
            <InputNumber placeholder="Daily Work Hours" value={form.dailyWorkHours} onChange={(value) => handleChange("dailyWorkHours", value)} className="!w-full !rounded-sm" min={0} />
            <Select value={form.status} onChange={(value) => handleChange("status", value)} options={statusOptions} className="w-full" />

            <Checkbox checked={form.addToDtrWorkHours} onChange={(event) => handleChange("addToDtrWorkHours", event.target.checked)}>
              <span className="text-lg font-semibold text-slate-900">Add to DTR Workhours</span>
            </Checkbox>
            <Checkbox checked={form.computeDaily} onChange={(event) => handleChange("computeDaily", event.target.checked)}>
              <span className="text-lg font-semibold text-slate-900">Compute Daily</span>
            </Checkbox>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="primary" onClick={handleSave} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700">
                Save
              </Button>
              <Button danger onClick={handleCancel} className="!rounded-sm">
                Cancel
              </Button>
            </div>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Other Employee Status</h2>
          </div>

          <div className="px-5 pb-5">
            <Table rowKey="key" dataSource={items} columns={columns} pagination={false} scroll={{ x: 920 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
