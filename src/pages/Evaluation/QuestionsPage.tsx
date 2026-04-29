import { Button, Checkbox, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

const departmentRows = [
  "Balao Admin Office",
  "Beloy Group",
  "Alfredo Group",
  "Land Dev Group",
  "Admin Support",
  "Balao Security Guard",
  "Electrical & Plumbing",
  "HATCHERY",
  "PIGERY",
  "BROILER",
  "BALAO STAFF",
  "BALAO STAFF",
  "PIGFARM",
].map((department, index) => ({ key: `${index + 1}`, department }));

export default function QuestionsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Evaluation" current="Questions" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Question</label>
              <Input placeholder="Question" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Status</label>
              <Select
                defaultValue="Active"
                options={[
                  { value: "Active", label: "Active" },
                  { value: "Inactive", label: "Inactive" },
                ]}
                className="w-full"
              />
            </div>

            <div className="max-h-[470px] overflow-y-auto rounded-sm border border-slate-200">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="w-[36px] p-2 text-left">
                      <Checkbox />
                    </th>
                    <th className="p-2 text-left font-semibold text-slate-800">Department</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentRows.map((row) => (
                    <tr key={row.key} className="border-b border-slate-100 last:border-b-0">
                      <td className="p-2">
                        <Checkbox />
                      </td>
                      <td className="p-2 text-slate-800">{row.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="px-4 py-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={pageSizeOptions.map((value) => ({ value, label: value }))}
                  className="w-[74px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[130px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              dataSource={[]}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              columns={[
                { title: "Questions", dataIndex: "question", width: 220 },
                { title: "Status", dataIndex: "status", width: 140 },
                { title: "Department", dataIndex: "department", width: 220 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
