import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialBranches = [
  { key: "1", name: "Cebu Main Office", code: "CEB-01", status: "Active" },
  { key: "2", name: "Bacolod Branch", code: "BCD-02", status: "Active" },
  { key: "3", name: "Tacloban Branch", code: "TAC-03", status: "Active" },
  { key: "4", name: "Iloilo Branch", code: "ILO-04", status: "Active" },
  { key: "5", name: "Bogo Satellite", code: "BOG-05", status: "Inactive" },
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

export default function BranchOfficePage() {
  const { message } = App.useApp();
  const [branches, setBranches] = useState(initialBranches);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({ name: "", code: "", status: "Active" });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredBranches = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return branches;
    return branches.filter((item) => [item.name, item.code, item.status].join(" ").toLowerCase().includes(term));
  }, [branches, search]);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Code",
      dataIndex: "code",
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.code.trim()) {
      message.warning("Please complete the branch or office form.");
      return;
    }

    setBranches((current) => [
      { key: `${Date.now()}`, name: form.name.trim(), code: form.code.trim(), status: form.status },
      ...current,
    ]);
    setForm({ name: "", code: "", status: "Active" });
    message.success("Branch/Office saved.");
  };

  const handleCancel = () => {
    setForm({ name: "", code: "", status: "Active" });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Branch/Office" current="Setup" />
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
              <label className="mb-2 block text-sm font-semibold text-slate-900">Code</label>
              <Input
                placeholder="Code"
                value={form.code}
                onChange={(event) => handleChange("code", event.target.value)}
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
              dataSource={filteredBranches}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 680 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
