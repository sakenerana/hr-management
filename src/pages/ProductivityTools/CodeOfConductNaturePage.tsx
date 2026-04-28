import { Button, Checkbox, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];
const conductRows: Array<Record<string, string>> = [];
const levelRows: Array<Record<string, string>> = [];

export default function CodeOfConductNaturePage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return conductRows;
    return conductRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center justify-between">
        <h1 className="mb-0 text-4xl font-normal text-slate-900">Code of Conduct - Nature</h1>
        <AppBreadcrumb parent="Code of Conduct - Nature" current="Setup" />
      </div>

      <section className="relative rounded-sm border border-slate-200 bg-[#3d7fb8] px-5 py-5 text-white shadow-sm">
        <button
          type="button"
          className="absolute left-1/2 top-4 inline-flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-slate-700/80 text-4xl text-white"
          aria-label="Close banner"
        >
          ×
        </button>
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
            <Select
              placeholder="Select Offense Natures"
              options={[]}
              className="w-full"
            />

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Code</label>
              <Input placeholder="Code" className="!rounded-none !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Sequence</label>
              <Input placeholder="Sequence" className="!rounded-none !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Description</label>
              <Input.TextArea placeholder="Description" rows={4} className="!rounded-none !border-slate-300" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Status</label>
              <Select
                defaultValue="Active"
                options={[
                  { value: "Active", label: "Active" },
                  { value: "Inactive", label: "Inactive" },
                ]}
                className="w-full"
              />
            </div>
          </div>

          <div className="border-t border-slate-200">
            <Table
              rowKey="key"
              size="small"
              dataSource={levelRows}
              pagination={false}
              locale={{ emptyText: " " }}
              columns={[
                {
                  title: <Checkbox checked={false} />,
                  dataIndex: "checked",
                  width: 36,
                  render: () => <Checkbox checked={false} />,
                },
                { title: "Levels", dataIndex: "levels", width: 220 },
                { title: "", dataIndex: "spacer", width: 70 },
                { title: "Sanctions", dataIndex: "sanctions", width: 290 },
              ]}
            />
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
              scroll={{ x: 860 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 140 },
                { title: "Description", dataIndex: "description", width: 220 },
                { title: "Sequence", dataIndex: "sequence", width: 170 },
                { title: "Status", dataIndex: "status", width: 140 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
