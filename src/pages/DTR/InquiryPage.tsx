import { Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { inquiryRows } from "./dtrData";

export default function InquiryPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [range, setRange] = useState("03/29/2026 - 04/01/2026");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return inquiryRows;
    return inquiryRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  const columns = [
    { title: "Date", dataIndex: "date" },
    { title: "Time", dataIndex: "time" },
    { title: "Source", dataIndex: "source" },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="DTR" current="Inquiry" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="mb-0 text-xl font-normal text-slate-900">Inquiry Logs</h2>
        </div>

        <div className="px-5 py-5">
          <div className="mb-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2 md:w-[474px]">
              <span className="text-sm font-medium text-slate-700">Range</span>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input value={range} onChange={(event) => setRange(event.target.value)} className="sm:w-[365px]" />
                <Button type="primary" className="!bg-sky-500 hover:!bg-sky-600">
                  Search
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={[10, 25, 50].map((value) => ({ value, label: value }))}
                  className="w-[74px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
              </div>
            </div>
          </div>

          <Table
            rowKey="key"
            dataSource={filteredRows}
            columns={columns}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: 980 }}
          />
        </div>
      </div>
    </div>
  );
}
