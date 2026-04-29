import { Button, Checkbox, Input, Select, Table } from "antd";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ApproversPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Application Approvers" current="Approvers" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Name</label>
              <Input className="!rounded-sm !border-slate-300 !py-2" />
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
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Application Types</label>
              <Select options={[]} className="w-full" />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-slate-700">Region</label>
                <Select placeholder="select..." options={[]} className="w-full" />
              </div>
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-slate-700">Branch</label>
                <Select placeholder="select..." options={[]} className="w-full" />
              </div>
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-slate-700">Department</label>
                <Select placeholder="select..." options={[]} className="w-full" />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Add User/s</label>
              <Select placeholder="Add User" options={[]} className="w-full" />
            </div>

            <label className="flex items-center gap-2 text-[15px] font-semibold text-slate-800">
              <Checkbox />
              Follow Sequence?
            </label>

            <div>
              <p className="mb-2 text-[15px] font-semibold text-slate-800">Users</p>
              <Table
                rowKey="key"
                pagination={false}
                dataSource={[]}
                locale={{ emptyText: "" }}
                columns={[
                  { title: "", dataIndex: "action", width: 50, render: () => <span className="text-red-500">⛔</span> },
                  { title: "Name", dataIndex: "name", width: 220 },
                  { title: "Sequence", dataIndex: "sequence", width: 120 },
                  { title: "Status", dataIndex: "status", width: 120 },
                ]}
              />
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
                { title: "Name", dataIndex: "name", width: 200 },
                { title: "Description", dataIndex: "description", width: 260 },
                { title: "Status", dataIndex: "status", width: 140 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
