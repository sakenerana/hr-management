import { Button, Checkbox, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function EmployeeBenefitsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Deductions / Earnings" current="Employee Benefits" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup Benefits</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <Input placeholder="Code" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Name" className="!rounded-sm !border-slate-300 !py-2" />
            <Input defaultValue="0.00" className="!rounded-sm !border-slate-300 !py-2" />
            <Select
              defaultValue="Active"
              options={[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
              ]}
              className="w-full"
            />

            <div className="space-y-4 pt-2">
              <div className="grid items-center gap-3 md:grid-cols-[auto_1fr]">
                <Checkbox />
                <div className="grid gap-3 sm:grid-cols-[240px_1fr] sm:items-center">
                  <span className="text-[15px] font-semibold text-slate-800">Is Attendance Benefit ?</span>
                  <Input placeholder="Minimum Minutes" className="!rounded-sm !border-slate-300 !py-2" />
                </div>
              </div>

              <div className="grid items-center gap-3 md:grid-cols-[auto_1fr]">
                <Checkbox />
                <div className="grid gap-3 sm:grid-cols-[240px_1fr] sm:items-center">
                  <span className="text-[15px] font-semibold text-slate-800">Is Overtime ?</span>
                  <Input placeholder="Minimum Minutes" className="!rounded-sm !border-slate-300 !py-2" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox />
                <span className="text-[15px] font-semibold text-slate-800">Exclude From Payroll</span>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox />
                <span className="text-[15px] font-semibold text-slate-800">Exclude From Employee's Benefits</span>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox />
                <span className="text-[15px] font-semibold text-slate-800">Add To Monthly Rate In Getting Basic Rate?</span>
              </div>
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
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              dataSource={[]}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              columns={[
                { title: "Name", dataIndex: "name", width: 220 },
                { title: "Status", dataIndex: "status", width: 180 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
