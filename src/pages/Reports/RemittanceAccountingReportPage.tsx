import { Button, DatePicker, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function RemittanceAccountingReportPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Report" current="Remittance Accounting Report" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Remittance Accounting Report</h2>
        </div>
        <div className="grid gap-3 border-b border-slate-200 px-4 py-4 md:grid-cols-4">
          <Select placeholder="Institution" options={[]} />
          <Select placeholder="Status" options={[]} />
          <DatePicker className="w-full" placeholder="Date Filed" />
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
              { title: "Reference No.", dataIndex: "referenceNo" },
              { title: "Institution", dataIndex: "institution" },
              { title: "Amount", dataIndex: "amount" },
              { title: "Date Filed", dataIndex: "dateFiled" },
              { title: "Status", dataIndex: "status" },
            ]}
          />
        </div>
      </section>
    </div>
  );
}

