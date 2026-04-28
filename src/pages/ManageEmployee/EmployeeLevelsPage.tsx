import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialLevels = [
  { key: "1", name: "Level 1" },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

export default function EmployeeLevelsPage() {
  const { message } = App.useApp();
  const [levels, setLevels] = useState(initialLevels);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [name, setName] = useState("");

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredLevels = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return levels;
    return levels.filter((item) => item.name.toLowerCase().includes(term));
  }, [levels, search]);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
  ];

  const handleSave = () => {
    if (!name.trim()) {
      message.warning("Please enter an employee level name.");
      return;
    }

    setLevels((current) => [{ key: `${Date.now()}`, name: name.trim() }, ...current]);
    setName("");
    message.success("Employee level saved.");
  };

  const handleCancel = () => {
    setName("");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Employee Levels" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input
              placeholder="Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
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
              dataSource={filteredLevels}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 560 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
