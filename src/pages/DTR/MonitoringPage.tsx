import { Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { monitoringRows } from "./dtrData";

export default function MonitoringPage() {
  const [pageSize, setPageSize] = useState(25);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return monitoringRows;
    return monitoringRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      render: (value: string) => <span className="text-blue-600">{value}</span>,
    },
    { title: "Sched | In 1", dataIndex: "schedIn1" },
    { title: "Sched | Out 1", dataIndex: "schedOut1" },
    { title: "Sched | In 2", dataIndex: "schedIn2" },
    { title: "Sched | Out 2", dataIndex: "schedOut2" },
    { title: "Sched | In 3", dataIndex: "schedIn3" },
    { title: "Sched | Out 3", dataIndex: "schedOut3" },
    { title: "WH", dataIndex: "wh", width: 72 },
    { title: "Lt", dataIndex: "lt", width: 72 },
    { title: "UT", dataIndex: "ut", width: 72 },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="DTR" current="Monitoring" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="mb-0 text-xl font-normal text-slate-900">Attendance Monitoring</h2>
        </div>

        <div className="px-5 py-5">
          <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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

          <Table
            rowKey="key"
            dataSource={filteredRows}
            columns={columns}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: 1400 }}
          />
        </div>
      </div>
    </div>
  );
}
