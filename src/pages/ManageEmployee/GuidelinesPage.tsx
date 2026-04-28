import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialGuidelines = [
  {
    key: "1",
    name: "Office Manual 2026",
    displayName: "Office Manual 2026",
    description: "Office policies and operating standards.",
    branch: "All Branch",
    department: "All Branch",
    fileName: "office-manual-2026.pdf",
  },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

const branchOptions = [
  { value: "All Branch", label: "All Branch" },
  { value: "Cebu Main Office", label: "Cebu Main Office" },
  { value: "Bacolod", label: "Bacolod" },
  { value: "Tacloban", label: "Tacloban" },
];

const departmentOptions = [
  { value: "All Branch", label: "All Branch" },
  { value: "Admin", label: "Admin" },
  { value: "HR", label: "HR" },
  { value: "Finance", label: "Finance" },
];

export default function GuidelinesPage() {
  const { message } = App.useApp();
  const [guidelines, setGuidelines] = useState(initialGuidelines);
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    name: "",
    displayName: "",
    description: "",
    branch: "Bacolod",
    department: "Admin",
    fileName: "",
  });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Display Name",
      dataIndex: "displayName",
    },
    {
      title: "Branch",
      dataIndex: "branch",
    },
    {
      title: "Department",
      dataIndex: "department",
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.displayName.trim()) {
      message.warning("Please complete the guidelines form.");
      return;
    }

    setGuidelines((current) => [
      {
        key: `${Date.now()}`,
        name: form.name.trim(),
        displayName: form.displayName.trim(),
        description: form.description.trim(),
        branch: form.branch,
        department: form.department,
        fileName: form.fileName,
      },
      ...current,
    ]);

    setForm({
      name: "",
      displayName: "",
      description: "",
      branch: "Bacolod",
      department: "Admin",
      fileName: "",
    });
    message.success("Guideline saved.");
  };

  const handleCancel = () => {
    setForm({
      name: "",
      displayName: "",
      description: "",
      branch: "Bacolod",
      department: "Admin",
      fileName: "",
    });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Guidelines" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input placeholder="Name" value={form.name} onChange={(event) => handleChange("name", event.target.value)} className="!rounded-sm" />
            <Input placeholder="Display Name" value={form.displayName} onChange={(event) => handleChange("displayName", event.target.value)} className="!rounded-sm" />
            <Input placeholder="Description" value={form.description} onChange={(event) => handleChange("description", event.target.value)} className="!rounded-sm" />
            <Select value={form.branch} onChange={(value) => handleChange("branch", value)} options={branchOptions} className="w-full" />
            <Select value={form.department} onChange={(value) => handleChange("department", value)} options={departmentOptions} className="w-full" />
            <input
              type="file"
              className="block w-full rounded-sm border border-slate-200 px-3 py-2 text-sm text-slate-600"
              onChange={(event) => handleChange("fileName", event.target.files?.[0]?.name || "")}
            />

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
          <div className="border-t-2 border-cyan-400 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Employee Guidelines</h2>
          </div>

          <div className="px-5 pb-5">
            <Table rowKey="key" dataSource={guidelines} columns={columns} pagination={false} scroll={{ x: 860 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
