import { Button, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function PayrollSummaryReportPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Report" current="Payroll Summary" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Payroll Summary</h2>
        </div>
        <div className="grid gap-3 border-b border-slate-200 px-4 py-4 md:grid-cols-4">
          <Select placeholder="Payroll Period" options={[]} />
          <Select placeholder="Frequency" options={[]} />
          <Select placeholder="Status" options={[]} />
          <Button className="!border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Generate</Button>
        </div>
        <div className="px-4 py-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Show</span>
              <Select value={pageSize} onChange={setPageSize} options={pageSizeOptions.map((value) => ({ value, label: value }))} className="w-[74px]" />
              <span>entries</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Search:</span>
              <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[180px]" />
            </div>
          </div>
          <Table
            rowKey="key"
            dataSource={[]}
            pagination={{ pageSize, position: ["bottomRight"] }}
            locale={{ emptyText: "No data available in table" }}
            columns={[
              { title: "Payroll No.", dataIndex: "payrollNo" },
              { title: "Period", dataIndex: "period" },
              { title: "Employees", dataIndex: "employees" },
              { title: "Gross Pay", dataIndex: "grossPay" },
              { title: "Net Pay", dataIndex: "netPay" },
            ]}
          />
        </div>
      </section>
    </div>
  );
}

