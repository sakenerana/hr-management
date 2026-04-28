import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialDepartments = [
  { key: "1", name: "Admin", code: "1" },
  { key: "57", name: "Aklan Satellite", code: "57" },
  { key: "61", name: "All Branch", code: "61" },
  { key: "56", name: "Antique Satellite", code: "56" },
  { key: "2", name: "Bacolod", code: "2" },
  { key: "3", name: "Bais Satellite", code: "3" },
  { key: "66", name: "Bantayan Satellite", code: "66" },
  { key: "37", name: "Barili Satellite", code: "37" },
  { key: "49", name: "Batangas", code: "49" },
  { key: "62", name: "Bogo Satellite", code: "62" },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

export default function DepartmentsPage() {
  const { message } = App.useApp();
  const [departments, setDepartments] = useState(initialDepartments);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredDepartments = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return departments;

    return departments.filter((item) =>
      [item.name, item.code].join(" ").toLowerCase().includes(term),
    );
  }, [departments, search]);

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
    if (!form.name || !form.code) {
      message.warning("Please complete the department form.");
      return;
    }

    const nextItem = {
      key: `${Date.now()}`,
      name: form.name,
      code: form.code,
    };

    setDepartments((current) => [nextItem, ...current]);
    setForm({ name: "", code: "" });
    message.success("Department saved.");
  };

  const handleCancel = () => {
    setForm({ name: "", code: "" });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Departments" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
              className="!rounded-sm"
            />
            <Input
              placeholder="Code"
              value={form.code}
              onChange={(event) => handleChange("code", event.target.value)}
              className="!rounded-sm"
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
              dataSource={filteredDepartments}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 620 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
