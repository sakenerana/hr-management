import { Button, Input, Select, Switch, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];
const overtimeRows = [
  {
    key: "1",
    code: "ORGOT",
    name: "Onsite Regular Overtime",
    rate: "100.00",
  },
];

export default function OvertimeTypesPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return overtimeRows;
    return overtimeRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center justify-between">
        <h1 className="mb-0 text-4xl font-normal text-slate-900">Overtime Types</h1>
        <AppBreadcrumb parent="Overtime Types" current="Setup" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-[#3d7fb8] px-5 py-5 text-white shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-8 border-white/70 bg-white/20 text-lg font-semibold">
            LOGO
          </div>
          <div>
            <h2 className="mb-1 text-[40px] font-normal text-white">Golden Garfields Development Corporation</h2>
            <p className="mb-0 text-[28px] font-semibold text-white">Balao, Barili, Cebu 6037 Philippines</p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(430px,1fr)_minmax(560px,1fr)]">
        <section className="rounded-sm border border-slate-200 border-t-2 border-t-amber-500 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="mb-0 text-[30px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-4 py-4">
            <Input placeholder="Code" className="!rounded-none !border-slate-300 !py-2" />
            <Input placeholder="Description" className="!rounded-none !border-slate-300 !py-2" />
            <Input placeholder="Default Percentage Rate (%)" className="!rounded-none !border-slate-300 !py-2" />
            <Select placeholder="Select Overtime Type" options={[]} className="w-full" />

            <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
              <span>Include in Payroll Computation</span>
              <Switch />
            </div>

            <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
              <span>Include in Billing</span>
              <Switch />
            </div>

            <Select value="Active" options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]} className="w-full" />
          </div>

          <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="mb-0 text-[30px] font-normal text-slate-900">List</h2>
          </div>

          <div className="space-y-3 px-4 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-base text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={pageSizeOptions.map((value) => ({ value, label: value }))}
                  className="w-[82px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-base text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              size="small"
              dataSource={filteredRows}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              scroll={{ x: 900 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 180 },
                { title: "Name", dataIndex: "name", width: 320 },
                { title: "Rate (%)", dataIndex: "rate", width: 180, align: "right" },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
