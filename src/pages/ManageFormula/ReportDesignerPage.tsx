import { Button, Input, Select, Table, Tag } from "antd";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ReportDesignerPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Manage Formula" current="Report Designer" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <Input placeholder="Name" className="!rounded-sm !border-slate-300 !py-2" />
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
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Column Listing</h2>
          </div>

          <div className="px-4 py-4">
            <Table
              rowKey="name"
              pagination={false}
              dataSource={[{ name: "Net Pay", status: "Active" }]}
              columns={[
                { title: "Name", dataIndex: "name", width: 220, render: (value) => <span className="text-blue-600">{value}</span> },
                {
                  title: "Status",
                  dataIndex: "status",
                  width: 180,
                  render: (value) => <Tag color="green">{value}</Tag>,
                },
              ]}
            />
            <p className="mb-0 mt-3 text-sm text-slate-700">Showing 1 to 1 of 1 entries</p>
          </div>
        </section>
      </div>
    </div>
  );
}
