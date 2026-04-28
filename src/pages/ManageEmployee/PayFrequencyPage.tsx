import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialFrequencies = [
  { key: "1", description: "Daily" },
  { key: "2", description: "Monthly" },
  { key: "3", description: "Semi-Monthly" },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

export default function PayFrequencyPage() {
  const { message } = App.useApp();
  const [frequencies, setFrequencies] = useState(initialFrequencies);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [description, setDescription] = useState("");

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredFrequencies = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return frequencies;
    return frequencies.filter((item) => item.description.toLowerCase().includes(term));
  }, [frequencies, search]);

  const columns = [
    {
      title: "Description",
      dataIndex: "description",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
  ];

  const handleSave = () => {
    if (!description.trim()) {
      message.warning("Please enter a pay frequency description.");
      return;
    }

    setFrequencies((current) => [{ key: `${Date.now()}`, description: description.trim() }, ...current]);
    setDescription("");
    message.success("Pay frequency saved.");
  };

  const handleCancel = () => {
    setDescription("");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Pay Frequency" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input
              placeholder="Description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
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
              dataSource={filteredFrequencies}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 560 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
