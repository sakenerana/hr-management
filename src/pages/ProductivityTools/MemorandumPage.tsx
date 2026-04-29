import { Button, Input, Radio, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];
const memoRows: Array<Record<string, string>> = [];

export default function MemorandumPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [memoType, setMemoType] = useState("announcements");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return memoRows;
    return memoRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Productivity Tools" current="Memorandum" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-sm border border-slate-200 border-t-2 border-t-amber-500 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 py-5">
            <Radio.Group value={memoType} onChange={(event) => setMemoType(event.target.value)} className="!w-full">
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-6">
                <Radio value="announcements" className="!m-0 text-base font-medium">Announcements</Radio>
                <Radio value="individual" className="!m-0 text-base font-medium">Individual</Radio>
              </div>
            </Radio.Group>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-slate-800">Title</label>
              <Input placeholder="Title" className="!rounded-sm !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-slate-800">Message</label>
              <Input.TextArea placeholder="Description" rows={5} className="!rounded-sm !border-slate-300" />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-slate-800">Thumbnail to use:</label>
              <input type="file" className="block w-full rounded-sm border border-slate-300 bg-white px-2 py-2 text-sm" />
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-slate-200 px-5 py-4">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="space-y-3 px-5 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={pageSizeOptions.map((value) => ({ value, label: value }))}
                  className="w-[82px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              size="small"
              dataSource={filteredRows}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              scroll={{ x: 760 }}
              columns={[
                { title: "Title", dataIndex: "title", width: 220 },
                { title: "Message", dataIndex: "message", width: 360 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}


