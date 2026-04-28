import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialPositions = [
  { key: "1", name: "Accountant", status: "Active" },
  { key: "2", name: "Accounting Clerk", status: "Active" },
  { key: "3", name: "Acctg. Health Services", status: "Active" },
  { key: "4", name: "Admin Staff", status: "Active" },
  { key: "5", name: "Administrative Aide", status: "Active" },
  { key: "6", name: "Administrative Aide for Tacloban", status: "Active" },
  { key: "7", name: "Administrative Manager", status: "Active" },
  { key: "8", name: "Assistant Administrative Manager", status: "Active" },
  { key: "9", name: "Assistant Chief Accountant", status: "Active" },
  { key: "10", name: "Assistant Manager", status: "Active" },
  { key: "11", name: "Branch Operations Officer", status: "Active" },
  { key: "12", name: "Collections Specialist", status: "Active" },
  { key: "13", name: "Compliance Analyst", status: "Active" },
  { key: "14", name: "Customer Service Associate", status: "Active" },
  { key: "15", name: "Finance Officer", status: "Active" },
  { key: "16", name: "HR Generalist", status: "Active" },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

const statusOptions = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

export default function EmployeePositionsPage() {
  const { message } = App.useApp();
  const [positions, setPositions] = useState(initialPositions);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({ name: "", status: "Active" });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredPositions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return positions;
    return positions.filter((item) => [item.name, item.status].join(" ").toLowerCase().includes(term));
  }, [positions, search]);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      message.warning("Please enter an employee position name.");
      return;
    }

    setPositions((current) => [
      { key: `${Date.now()}`, name: form.name.trim(), status: form.status },
      ...current,
    ]);
    setForm({ name: "", status: "Active" });
    message.success("Employee position saved.");
  };

  const handleCancel = () => {
    setForm({ name: "", status: "Active" });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Employee Positions" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                className="!rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Status</label>
              <Select
                value={form.status}
                onChange={(value) => handleChange("status", value)}
                options={statusOptions}
                className="w-full" />
      </div>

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
          <div className="border-t-2 border-sky-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="px-5 pb-5">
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
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
      </div>
            </div>

            <Table
              rowKey="key"
              dataSource={filteredPositions}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 620 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
