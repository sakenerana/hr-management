import { Button, Input, Select, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

const mockRows = [
  {
    key: "1",
    plan: "Core HR",
    cycle: "Monthly",
    activeEmployees: 124,
    rate: 99,
    amount: 12276,
    dueDate: "2026-05-10",
    status: "Pending",
  },
  {
    key: "2",
    plan: "Attendance Plus",
    cycle: "Monthly",
    activeEmployees: 124,
    rate: 29,
    amount: 3596,
    dueDate: "2026-05-10",
    status: "Pending",
  },
  {
    key: "3",
    plan: "Payroll Pro",
    cycle: "Monthly",
    activeEmployees: 124,
    rate: 49,
    amount: 6076,
    dueDate: "2026-05-10",
    status: "Pending",
  },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function BillingPerSubscriptionPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [cycle, setCycle] = useState("Monthly");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return mockRows;
    return mockRows.filter((row) => row.plan.toLowerCase().includes(term));
  }, [search]);

  const totalAmount = filteredRows.reduce((sum, row) => sum + row.amount, 0);
  const totalEmployees = filteredRows[0]?.activeEmployees ?? 0;

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Bills" current="Billing per Subscription" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-amber-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Billing per Subscription</h2>
        </div>

        <div className="grid gap-3 border-b border-slate-200 px-4 py-4 md:grid-cols-3">
          <div className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="mb-1 text-xs uppercase tracking-wide text-slate-500">Active Employees</p>
            <p className="mb-0 text-xl font-semibold text-slate-800">{totalEmployees}</p>
          </div>
          <div className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="mb-1 text-xs uppercase tracking-wide text-slate-500">Billing Cycle</p>
            <p className="mb-0 text-xl font-semibold text-slate-800">{cycle}</p>
          </div>
          <div className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="mb-1 text-xs uppercase tracking-wide text-slate-500">Estimated Total</p>
            <p className="mb-0 text-xl font-semibold text-slate-800">{formatCurrency(totalAmount)}</p>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="mb-3 grid gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
            <Input
              placeholder="Search subscription plan"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full"
            />
            <Select
              value={cycle}
              onChange={setCycle}
              options={[
                { value: "Monthly", label: "Monthly" },
                { value: "Quarterly", label: "Quarterly" },
                { value: "Yearly", label: "Yearly" },
              ]}
              className="min-w-[140px]"
            />
            <Button className="!rounded-sm">Preview Invoice</Button>
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">
              Generate Billing
            </Button>
          </div>

          <div className="mb-3 flex items-center gap-2 text-sm text-slate-700">
            <span>Show</span>
            <Select
              value={pageSize}
              onChange={setPageSize}
              options={pageSizeOptions.map((value) => ({ value, label: value }))}
              className="w-[74px]"
            />
            <span>entries</span>
          </div>

          <Table
            rowKey="key"
            dataSource={filteredRows}
            pagination={{ pageSize, position: ["bottomRight"] }}
            columns={[
              { title: "Subscription Plan", dataIndex: "plan", width: 220 },
              { title: "Cycle", dataIndex: "cycle", width: 120 },
              { title: "Active Employees", dataIndex: "activeEmployees", width: 160 },
              {
                title: "Rate / Employee",
                dataIndex: "rate",
                width: 140,
                render: (value: number) => formatCurrency(value),
              },
              {
                title: "Amount",
                dataIndex: "amount",
                width: 140,
                render: (value: number) => <span className="font-medium text-slate-800">{formatCurrency(value)}</span>,
              },
              { title: "Due Date", dataIndex: "dueDate", width: 140 },
              {
                title: "Status",
                dataIndex: "status",
                width: 120,
                render: (value: string) => <Tag color={value === "Pending" ? "gold" : "green"}>{value}</Tag>,
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
