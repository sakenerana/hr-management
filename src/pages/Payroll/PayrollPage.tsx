import { PlusOutlined, PrinterOutlined } from "@ant-design/icons";
import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function PayrollPage() {
  const { message } = App.useApp();
  const [activeStatusTab, setActiveStatusTab] = useState("Payroll");
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [rows] = useState<any[]>([]);
  const statusTabs = ["Payroll", "Adjustment", "Special Payroll"];

  const filteredRows = useMemo(
    () =>
      rows.filter((item) =>
        [
          item.setupDate,
          item.controlNo,
          item.period,
          item.payrollDate,
          item.total,
          item.setupBy,
          item.approvedBy,
          item.postedBy,
          item.status,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [rows, search],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Payroll" />
      </div>

      <div className="classic-module-shell payroll-classic rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="classic-status-row flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-3 py-3 md:px-4">
          <div className="flex flex-wrap gap-0 overflow-hidden rounded-sm border border-slate-200">
            {statusTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveStatusTab(tab)}
                className={`leave-status-tab !gap-2 !px-3 !py-2 !text-[13px] ${activeStatusTab === tab ? "leave-status-tab-active" : ""}`}
              >
                <span className="leave-status-count">0</span>
                <span>{tab}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className="!rounded-sm !bg-emerald-600 hover:!bg-emerald-700"
              onClick={() => message.info("New Payroll form coming next.")}
            >
              Create New
            </Button>
            <Button icon={<PrinterOutlined />} className="!rounded-sm">
              Print
            </Button>
          </div>
        </div>

        <div className="grid gap-3 border-b border-slate-200 px-3 py-3 lg:grid-cols-[auto_1fr_auto] lg:items-center md:px-4">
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

          <div />

          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Search:</span>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-[230px]"
            />
          </div>
        </div>

        <div className="px-3 py-3 md:px-4">
          <Table
            rowKey="key"
            size="small"
            dataSource={filteredRows}
            pagination={false}
            locale={{ emptyText: "No data available in table" }}
            scroll={{ x: 1280 }}
            columns={[
              { title: "Employee", dataIndex: "employee", width: 190 },
              { title: "Type", dataIndex: "type", width: 120 },
              { title: "From", dataIndex: "from", width: 120 },
              { title: "To", dataIndex: "to", width: 100 },
              { title: "Days(Total) / Hours", dataIndex: "daysHours", width: 240 },
              { title: "Reason", dataIndex: "reason", width: 160 },
              { title: "Attachment", dataIndex: "attachment", width: 160 },
              { title: "Filed", dataIndex: "filed", width: 140 },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
