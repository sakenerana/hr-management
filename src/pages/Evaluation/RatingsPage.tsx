import { Button, Input, Table } from "antd";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function RatingsPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Evaluation" current="Ratings" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Code</label>
              <Input placeholder="Input Code Name" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Name</label>
              <Input placeholder="Input Name" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Grade</label>
              <Input placeholder="Input Grade" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-800">Sequence</label>
              <Input placeholder="Input Sequence" className="!rounded-sm !border-slate-300 !py-2" />
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Evaluation Ratings List</h2>
          </div>

          <div className="px-4 py-4">
            <Table
              rowKey="key"
              pagination={false}
              dataSource={[]}
              columns={[
                { title: "Code", dataIndex: "code", width: 120 },
                { title: "Name", dataIndex: "name", width: 160 },
                { title: "Grade", dataIndex: "grade", width: 140 },
                { title: "Sequence", dataIndex: "sequence", width: 140 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
