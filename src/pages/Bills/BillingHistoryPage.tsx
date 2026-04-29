import { Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function BillingHistoryPage() {
  const [invoicePageSize, setInvoicePageSize] = useState(10);
  const [receiptPageSize, setReceiptPageSize] = useState(10);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Bills" current="Billing History" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Billing Invoices</h2>
          </div>

          <div className="px-4 py-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-700">
              <span>Show</span>
              <Select
                value={invoicePageSize}
                onChange={setInvoicePageSize}
                options={pageSizeOptions.map((value) => ({ value, label: value }))}
                className="w-[64px]"
              />
              <span>entries</span>
            </div>

            <Table
              rowKey="key"
              dataSource={[]}
              pagination={{ pageSize: invoicePageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              columns={[
                { title: "Date", dataIndex: "date", width: 140 },
                { title: "Invoice No.", dataIndex: "invoiceNo", width: 220 },
                { title: "No. of Active Employees", dataIndex: "activeEmployees", width: 240 },
                { title: "Action", dataIndex: "action", width: 140 },
              ]}
            />
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Payment Receipt</h2>
          </div>

          <div className="px-4 py-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-700">
              <span>Show</span>
              <Select
                value={receiptPageSize}
                onChange={setReceiptPageSize}
                options={pageSizeOptions.map((value) => ({ value, label: value }))}
                className="w-[64px]"
              />
              <span>entries</span>
            </div>

            <Table
              rowKey="key"
              dataSource={[]}
              pagination={{ pageSize: receiptPageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              columns={[
                { title: "Date", dataIndex: "date", width: 140 },
                { title: "Invoice No.", dataIndex: "invoiceNo", width: 220 },
                { title: "Receipt No.", dataIndex: "receiptNo", width: 180 },
                { title: "Action", dataIndex: "action", width: 140 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
