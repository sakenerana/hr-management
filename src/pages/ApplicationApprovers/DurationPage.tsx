import { Button, Input, Select, Table } from "antd";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function DurationPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Application Approvers" current="Duration" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Duration Type</label>
              <Select
                defaultValue="Days"
                options={[
                  { value: "Days", label: "Days" },
                  { value: "Hours", label: "Hours" },
                ]}
                className="w-full"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Name</label>
              <Input placeholder="Name" className="!rounded-sm !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Description</label>
              <Input.TextArea placeholder="Description" rows={3} className="!rounded-sm !border-slate-300" />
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
              <p className="mb-2 text-[15px] font-semibold text-slate-800">In Between</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[14px] font-semibold text-slate-700">Min</label>
                  <Input className="!rounded-sm !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-semibold text-slate-700">Max</label>
                  <Input className="!rounded-sm !border-slate-300 !py-2" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="px-4 py-4">
            <Table
              rowKey="key"
              pagination={false}
              dataSource={[]}
              columns={[
                { title: "Name", dataIndex: "name", width: 180 },
                { title: "Description", dataIndex: "description", width: 220 },
                { title: "Min", dataIndex: "min", width: 100 },
                { title: "Max", dataIndex: "max", width: 100 },
                { title: "Status", dataIndex: "status", width: 120 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
