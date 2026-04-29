import { Button, Checkbox, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

const listRows = [
  { key: "1", displayName: "13th Month", name: "13th.month", formula: "" },
  { key: "2", displayName: "Absent Hours", name: "absent.hours", formula: "" },
  { key: "3", displayName: "Adjustments", name: "adjustments", formula: "" },
  { key: "4", displayName: "Advances Deductions", name: "advances.deductions", formula: "" },
  { key: "5", displayName: "Allowance", name: "allowance", formula: "" },
  { key: "6", displayName: "Annual Gross Basic Pay", name: "13th.month.overall", formula: "" },
  { key: "7", displayName: "Basic Pay", name: "basic.pay", formula: "" },
  { key: "8", displayName: "Basic Rate", name: "basic.rate", formula: "" },
  { key: "9", displayName: "Cola Pay", name: "cola.pay", formula: "" },
  { key: "10", displayName: "Daily Cola Rate", name: "cola.rate", formula: "" },
];

export default function ReportColumnsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Manage Formula" current="Report Columns" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Column Setup</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-0">
            <div className="flex border-b border-slate-200">
              <button type="button" className="border-t-2 border-t-sky-500 px-4 py-2 text-[26px] text-slate-800">
                Setup
              </button>
              <button type="button" className="px-4 py-2 text-[26px] text-slate-700">
                Payroll Frequency Formula
              </button>
            </div>

            <div className="space-y-3 py-4">
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Name</label>
                <Input placeholder="Name" className="!rounded-sm !border-slate-300 !py-2" />
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Display Name</label>
                <Input placeholder="Column Name" className="!rounded-sm !border-slate-300 !py-2" />
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Default Value</label>
                <Input placeholder="Default Value" className="!rounded-sm !border-slate-300 !py-2" />
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Threshold (Amount / Percentage)</label>
                <Input placeholder="Threshold Value" className="!rounded-sm !border-slate-300 !py-2" />
              </div>
              <div className="flex flex-wrap items-center gap-4 py-1">
                <label className="flex items-center gap-2 text-[15px] font-semibold text-slate-800">
                  <Checkbox />
                  Use Percentage (%)
                </label>
                <label className="flex items-center gap-2 text-[15px] font-semibold text-slate-800">
                  <Checkbox />
                  Check Threshold
                </label>
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Data Type</label>
                <Select defaultValue="String" options={[{ value: "String", label: "String" }]} className="w-full" />
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Cost Center</label>
                <Select options={[]} className="w-full" />
              </div>
              <div className="flex flex-wrap items-center gap-4 py-1">
                <label className="flex items-center gap-2 text-[15px] font-semibold text-slate-800">
                  <Checkbox />
                  Has Account
                </label>
                <label className="flex items-center gap-2 text-[15px] font-semibold text-slate-800">
                  <Checkbox />
                  Mandatory
                </label>
              </div>
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Payroll Conditions</label>
                <Select defaultValue="N/A" options={[{ value: "N/A", label: "N/A" }]} className="w-full" />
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
                <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">General Formula</label>
                <Input.TextArea rows={3} className="!rounded-sm !border-slate-300" />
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
                <Select value={pageSize} onChange={setPageSize} options={pageSizeOptions.map((v) => ({ value: v, label: v }))} className="w-[74px]" />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(e) => setSearch(e.target.value)} className="w-[170px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              dataSource={listRows}
              pagination={{ pageSize, position: ["bottomRight"] }}
              columns={[
                { title: "Display Name", dataIndex: "displayName", width: 180, render: (v) => <span className="text-blue-600">{v}</span> },
                { title: "Name", dataIndex: "name", width: 180 },
                { title: "Formula", dataIndex: "formula", width: 230 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
