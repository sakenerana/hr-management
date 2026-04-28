import {
  DownloadOutlined,
  ImportOutlined,
  PrinterOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { App, Button, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function DailyTimeRecordPage() {
  const { message } = App.useApp();
  const [pageSize, setPageSize] = useState(10);
  const rows: any[] = [];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Daily Time Record" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[24px] font-normal text-slate-900">
            <PrinterOutlined />
            <span>Daily Time Record</span>
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={<SearchOutlined />} className="!rounded-sm !border-0 !bg-sky-500 !text-white hover:!bg-sky-600 hover:!text-white">
              Compute DTR
            </Button>
            <Button icon={<PrinterOutlined />} className="!rounded-sm !border-0 !bg-blue-900 !text-white hover:!bg-blue-950 hover:!text-white">
              DTR Excel
            </Button>
            <Button icon={<DownloadOutlined />} className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
              Download DTR Format
            </Button>
            <Button icon={<ImportOutlined />} className="!rounded-sm !border-0 !bg-amber-500 !text-white hover:!bg-amber-600 hover:!text-white">
              Import DTR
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
            scroll={{ x: 980 }}
            columns={[
              { title: "Setup Date", dataIndex: "setupDate", width: 180 },
              { title: "Control No.", dataIndex: "controlNo", width: 180 },
              { title: "Period", dataIndex: "period", width: 140 },
              { title: "Setup By", dataIndex: "setupBy", width: 180 },
              { title: "Status", dataIndex: "status", width: 140 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
