import { Button, Input, Select, Switch, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];
const leaveRows: Array<Record<string, string>> = [];

const optionRows = [
  "Include Attachment",
  "Include in Payroll Computation",
  "Is Convertible to Cash",
  "Is Accumulated",
  "Is With Pay",
  "Allow employee to create application with zero(0) credits",
  "Include Dayoff and Holiday days in credits deduction",
];

export default function LeaveTypesPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [activeOptionTab, setActiveOptionTab] = useState<"options" | "employee-status" | "gender" | "duration">("options");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return leaveRows;
    return leaveRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center justify-between">
        <h1 className="mb-0 text-4xl font-normal text-slate-900">Leave Types</h1>
        <AppBreadcrumb parent="Leave Types" current="Setup" />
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
            <div className="flex items-center justify-between gap-2">
              <h2 className="mb-0 text-[30px] font-normal text-slate-900">Setup</h2>
              <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Accumulate Credits</Button>
            </div>
          </div>

          <div className="space-y-3 px-4 py-4">
            <Input placeholder="Code" className="!rounded-none !border-slate-300 !py-2" />
            <Input placeholder="Description" className="!rounded-none !border-slate-300 !py-2" />

            <div className="grid grid-cols-[1fr_120px] items-center gap-4">
              <label className="text-[16px] font-semibold text-slate-900">Allowable number of days before filing an application?</label>
              <Input className="!rounded-none !border-slate-300 !py-1.5" />
            </div>

            <div className="grid grid-cols-[1fr_120px] items-center gap-4">
              <label className="text-[16px] font-semibold text-slate-900">Employee Monthly-Rate Divisor</label>
              <Input className="!rounded-none !border-slate-300 !py-1.5" />
            </div>

            <div className="pt-2">
              <div className="flex flex-wrap border-b border-slate-200">
                {[
                  ["options", "Options"],
                  ["employee-status", "Employee Status"],
                  ["gender", "Gender"],
                  ["duration", "Duration"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveOptionTab(key as typeof activeOptionTab)}
                    className={[
                      "border-b-2 px-3 py-2 text-[14px]",
                      activeOptionTab === key ? "border-sky-500 text-slate-900" : "border-transparent text-slate-700",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeOptionTab === "options" ? (
                <div className="border border-t-0 border-slate-200">
                  <div className="grid grid-cols-[56px_1fr] border-b border-slate-200 bg-slate-50">
                    <div className="px-2 py-2">
                      <Switch size="small" />
                    </div>
                    <div className="px-2 py-2 text-[16px] font-semibold text-slate-900">Description</div>
                  </div>
                  {optionRows.map((row) => (
                    <div key={row} className="grid grid-cols-[56px_1fr] border-b border-slate-200 last:border-b-0">
                      <div className="px-2 py-2">
                        <Switch size="small" />
                      </div>
                      <div className="px-2 py-2 text-[16px] font-semibold text-slate-900">{row}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border border-t-0 border-slate-200 p-3 text-slate-500">No options configured.</div>
              )}
            </div>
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
              scroll={{ x: 700 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 220 },
                { title: "Name", dataIndex: "name", width: 320 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
