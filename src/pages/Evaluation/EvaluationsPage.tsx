import { Button, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function EvaluationsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Evaluation" current="Evaluations" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Title</label>
              <Input placeholder="Title" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Description</label>
              <Input.TextArea placeholder="Description" rows={4} className="!rounded-sm !border-slate-300" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Evaluation Template</label>
              <Select placeholder="Select Evaluation Template" options={[]} className="w-full" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Evaluator Group</label>
              <Select placeholder="Select Evaluator Group" options={[]} className="w-full" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Evaluatees:</label>
              <Input addonBefore={<span className="text-slate-500">👤</span>} placeholder="Select Employee(s)" />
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
                { title: "Title", dataIndex: "title", width: 180 },
                { title: "Description", dataIndex: "description", width: 240 },
                { title: "Filed", dataIndex: "filed", width: 120 },
                { title: "", dataIndex: "actions", width: 80 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
