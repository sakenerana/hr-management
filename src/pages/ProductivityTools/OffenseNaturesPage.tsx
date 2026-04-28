import { Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];
const natureRows: Array<Record<string, string>> = [];

export default function OffenseNaturesPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return natureRows;
    return natureRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center justify-between">
        <h1 className="mb-0 text-4xl font-normal text-slate-900">Offense Nature</h1>
        <AppBreadcrumb parent="Offense Nature" current="Setup" />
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
            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Code</label>
              <Input placeholder="Input Code Name" className="!rounded-none !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Sequence</label>
              <Input placeholder="Input Sequence" className="!rounded-none !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Description</label>
              <Input placeholder="Input Description" className="!rounded-none !border-slate-300 !py-2" />
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="mb-0 text-[30px] font-normal text-slate-900">Nature of Offense List</h2>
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
              scroll={{ x: 760 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 150 },
                { title: "Sequence", dataIndex: "sequence", width: 190 },
                { title: "Description", dataIndex: "description", width: 260 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
