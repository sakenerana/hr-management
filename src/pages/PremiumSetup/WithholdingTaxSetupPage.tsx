import { Button, Input, Select, Table } from "antd";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const withholdingTypeOptions = [
  { value: "semi-monthly", label: "Semi-Monthly" },
  { value: "weekly", label: "Weekly" },
];

const listRows = [
  { key: "1", code: "SEMI", description: "Semi-Monthly Payroll", exemption: "0.00" },
  { key: "2", code: "WEEKLY", description: "Weekly Payroll", exemption: "0.00" },
];

export default function WithholdingTaxSetupPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Premium Setup" current="Withholding Tax" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <Select
              defaultValue="semi-monthly"
              options={withholdingTypeOptions}
              className="w-full"
            />
            <Input placeholder="Code" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Description" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Exemption" className="!rounded-sm !border-slate-300 !py-2" />

            <div className="grid gap-3 md:grid-cols-3">
              <Input placeholder="Gross Income" className="!rounded-sm !border-slate-300 !py-2" />
              <Input placeholder="Fixed Tax" className="!rounded-sm !border-slate-300 !py-2" />
              <Input placeholder="Excess" className="!rounded-sm !border-slate-300 !py-2" />
            </div>

            <div className="flex justify-end">
              <Button className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
                Add
              </Button>
            </div>

            <Table
              rowKey="column"
              pagination={false}
              dataSource={[]}
              locale={{ emptyText: "" }}
              columns={[
                { title: "Column", dataIndex: "column", width: 100 },
                { title: "Gross Income", dataIndex: "grossIncome", width: 160 },
                { title: "Fixed Tax", dataIndex: "fixedTax", width: 120 },
                { title: "Excess", dataIndex: "excess", width: 90 },
                { title: "Actions", dataIndex: "actions", width: 100 },
              ]}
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
            <Table
              rowKey="key"
              dataSource={listRows}
              pagination={false}
              columns={[
                { title: "Code", dataIndex: "code", width: 110, render: (value) => <span className="text-blue-600">{value}</span> },
                { title: "Description", dataIndex: "description", width: 280 },
                { title: "Exemption", dataIndex: "exemption", width: 140, align: "right" },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
