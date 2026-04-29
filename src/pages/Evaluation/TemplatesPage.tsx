import { Button, Checkbox, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function TemplatesPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Evaluation" current="Templates" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Template Name</label>
              <Input placeholder="Template Name" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Description</label>
              <Input placeholder="Description" className="!rounded-sm !border-slate-300 !py-2" />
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
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Department Tag</label>
              <Select placeholder="-- Select --" options={[]} className="w-full" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Questioner Dept. Tag</label>
              <Select placeholder="-- Select --" options={[]} className="w-full" />
            </div>
          </div>

          <div className="border-b border-slate-200 px-4 py-3">
            <div className="flex items-center gap-2">
              <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
              <Button danger className="!rounded-sm">Cancel</Button>
            </div>
          </div>

          <div className="px-4 py-3">
            <p className="mb-2 text-[15px] font-semibold text-slate-800">Select Questions</p>
            <Table
              rowKey="key"
              pagination={false}
              dataSource={[]}
              columns={[
                {
                  title: "",
                  dataIndex: "checked",
                  width: 50,
                  render: () => <Checkbox />,
                },
                { title: "Question", dataIndex: "question", width: 320 },
                { title: "Sequence", dataIndex: "sequence", width: 120 },
              ]}
            />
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
                { title: "Name", dataIndex: "name", width: 170 },
                { title: "Description", dataIndex: "description", width: 190 },
                { title: "Question", dataIndex: "question", width: 170 },
                { title: "Status", dataIndex: "status", width: 130 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
