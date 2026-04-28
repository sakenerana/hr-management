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
      <div className="flex items-center justify-between">
        <h1 className="mb-0 text-4xl font-normal text-slate-900">Memorandum</h1>
        <AppBreadcrumb parent="Productivity Tools" current="Memorandum" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(430px,1fr)_minmax(560px,1.4fr)]">
        <section className="rounded-sm border border-slate-200 border-t-2 border-t-emerald-500 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="mb-0 text-[30px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-4 py-4">
            <Radio.Group value={memoType} onChange={(event) => setMemoType(event.target.value)} className="!w-full">
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-6">
                <Radio value="announcements" className="!m-0 text-base font-semibold">Announcements</Radio>
                <Radio value="individual" className="!m-0 text-base font-semibold">Individual</Radio>
              </div>
            </Radio.Group>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Title</label>
              <Input placeholder="Title" className="!rounded-none !border-slate-300 !py-2" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Message</label>
              <Input.TextArea placeholder="Description" rows={5} className="!rounded-none !border-slate-300" />
            </div>

            <div>
              <label className="mb-1.5 block text-lg font-semibold text-slate-800">Thumbnail to use:</label>
              <input type="file" className="block w-full rounded-none border border-slate-300 bg-white px-2 py-1 text-sm" />
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="mb-0 text-[30px] font-normal text-slate-900">List</h2>
          </div>

          <div className="space-y-3 px-4 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-base text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={pageSizeOptions.map((value) => ({ value, label: value }))}
                  className="w-[82px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-base text-slate-700">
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
                { title: "Filed", dataIndex: "filed", width: 140 },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
