import { DownloadOutlined, ImportOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function AdminPerformanceBasedRecordPage() {
  const [pageSize, setPageSize] = useState(10);
  const rows: any[] = [];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Performance Based Record" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <TeamOutlined />
            <span>Performance Base Record</span>
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={<DownloadOutlined />} className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
              Download PBR Format
            </Button>
            <Button icon={<ImportOutlined />} className="!rounded-sm !border-0 !bg-amber-500 !text-white hover:!bg-amber-600 hover:!text-white">
              Import PBR
            </Button>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="mb-3 flex items-center gap-2 text-base text-slate-700">
            <span>Show</span>
            <Select
              value={pageSize}
              onChange={setPageSize}
              options={pageSizeOptions.map((value) => ({ value, label: value }))}
              className="w-[82px]"
            />
            <span>entries</span>
          </div>

          <Table
            rowKey="key"
            size="small"
            dataSource={rows}
            pagination={{ pageSize, position: ["bottomRight"] }}
            locale={{ emptyText: "No data available in table" }}
            scroll={{ x: 1200 }}
            columns={[
              { title: "Setup Date", dataIndex: "setupDate", width: 190 },
              { title: "Control No.", dataIndex: "controlNo", width: 190 },
              { title: "Period", dataIndex: "period", width: 190 },
              { title: "Payroll Date", dataIndex: "payrollDate", width: 260 },
              { title: "Setup By", dataIndex: "setupBy", width: 180 },
              { title: "Status", dataIndex: "status", width: 160 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
