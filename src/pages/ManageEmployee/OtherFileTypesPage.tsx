import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialFileTypes = [
  { key: "1", name: "Resume", description: "Applicant and employee resume documents", status: "Active" },
  { key: "2", name: "Certificate", description: "Training and completion certificates", status: "Active" },
  { key: "3", name: "Government ID", description: "Compliance and identification attachments", status: "Active" },
  { key: "4", name: "Disciplinary Record", description: "Employee case and incident documentation", status: "Inactive" },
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

export default function OtherFileTypesPage() {
  const { message } = App.useApp();
  const [fileTypes, setFileTypes] = useState(initialFileTypes);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({ name: "", description: "", status: "Active" });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredFileTypes = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return fileTypes;
    return fileTypes.filter((item) => [item.name, item.description, item.status].join(" ").toLowerCase().includes(term));
  }, [fileTypes, search]);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Description",
      dataIndex: "description",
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
    if (!form.name.trim() || !form.description.trim()) {
      message.warning("Please complete the file type form.");
      return;
    }

    setFileTypes((current) => [
      { key: `${Date.now()}`, name: form.name.trim(), description: form.description.trim(), status: form.status },
      ...current,
    ]);
    setForm({ name: "", description: "", status: "Active" });
    message.success("File type saved.");
  };

  const handleCancel = () => {
    setForm({ name: "", description: "", status: "Active" });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Other File Types" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input placeholder="Name" value={form.name} onChange={(event) => handleChange("name", event.target.value)} className="!rounded-sm" />
            <Input placeholder="Description" value={form.description} onChange={(event) => handleChange("description", event.target.value)} className="!rounded-sm" />
            <Select value={form.status} onChange={(value) => handleChange("status", value)} options={statusOptions} className="w-full" />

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
              dataSource={filteredFileTypes}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 760 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
