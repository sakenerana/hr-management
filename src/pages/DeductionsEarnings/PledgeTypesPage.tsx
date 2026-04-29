import { Button, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function PledgeTypesPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Deductions / Earnings" current="Pledge Types" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup Pledges</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <Input placeholder="Code" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Description" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Limit Amount" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Sequence" className="!rounded-sm !border-slate-300 !py-2" />
            <Select
              defaultValue="Active"
              options={[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
              ]}
              className="w-full"
            />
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
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              dataSource={[]}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              columns={[
                { title: "Code", dataIndex: "code", width: 120 },
                { title: "Description", dataIndex: "description", width: 220 },
                { title: "Limit", dataIndex: "limit", width: 130 },
                { title: "Sequence", dataIndex: "sequence", width: 130 },
                { title: "Status", dataIndex: "status", width: 130 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
