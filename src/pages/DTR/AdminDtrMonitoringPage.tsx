import { ClockCircleOutlined } from "@ant-design/icons";
import { Button, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function AdminDtrMonitoringPage() {
  const [pageSize, setPageSize] = useState(10);
  const [employee, setEmployee] = useState("abellanosa");
  const [range, setRange] = useState("");
  const [search, setSearch] = useState("");
  const rows: Array<Record<string, string>> = [];

  const filteredRows = rows.filter((row) =>
    Object.values(row)
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="DTR Monitoring" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <ClockCircleOutlined />
            <span>DTR Monitoring</span>
          </h1>
        </div>

        <div className="px-4 py-4">
          <div className="mb-4 grid gap-4 md:grid-cols-[minmax(280px,410px)_minmax(220px,280px)_auto] md:items-end">
            <div>
              <p className="mb-1.5 text-[15px] font-semibold text-slate-800">Employee</p>
              <Select
                value={employee}
                onChange={setEmployee}
                className="w-full"
                options={[{ value: "abellanosa", label: "ABELLANOSA, MOISES JR." }]}
              />
            </div>
            <div>
              <p className="mb-1.5 text-[15px] font-semibold text-slate-800">Range</p>
              <Input value={range} onChange={(event) => setRange(event.target.value)} />
            </div>
            <Button type="primary" className="!h-10 !rounded-sm !bg-sky-500 hover:!bg-sky-600">
              Search
            </Button>
          </div>

          <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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
              <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
            </div>
          </div>

          <Table
            rowKey="key"
            size="small"
            dataSource={filteredRows}
            pagination={{ pageSize, position: ["bottomRight"] }}
            locale={{ emptyText: "No data available in table" }}
            scroll={{ x: 920 }}
            columns={[
              { title: "Date", dataIndex: "date", width: 180 },
              { title: "Time", dataIndex: "time", width: 220 },
              { title: "Added Reason", dataIndex: "addedReason", width: 360 },
              { title: "Is Added By", dataIndex: "isAddedBy", width: 260 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
