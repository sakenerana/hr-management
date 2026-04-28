import { Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { postedPeriods } from "./dtrData";

export default function PostedPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return postedPeriods;
    return postedPeriods.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  const columns = [
    {
      title: "Period",
      dataIndex: "period",
      render: (value: string) => <span className="text-blue-600">{value}</span>,
    },
    { title: "Payroll Date", dataIndex: "payrollDate" },
    { title: "Payroll Condition", dataIndex: "payrollCondition" },
    { title: "Posted On", dataIndex: "postedOn" },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="DTR" current="Posted" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="mb-0 text-xl font-normal text-slate-900">Payroll Summary</h2>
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
            scroll={{ x: 980 }}
          />
        </div>
      </div>
    </div>
  );
}
