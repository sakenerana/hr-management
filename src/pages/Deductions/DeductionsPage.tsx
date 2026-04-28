import {
  DownloadOutlined,
  ExportOutlined,
  ImportOutlined,
  PrinterOutlined,
} from "@ant-design/icons";
import { Button, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function DeductionsPage() {
  const [pageSize, setPageSize] = useState(10);
  const rows: any[] = [];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Deductions" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 text-[24px] font-normal text-slate-900">Deductions</h1>
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={<DownloadOutlined />} className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
              Download Deduction Format
            </Button>
            <Button icon={<ImportOutlined />} className="!rounded-sm !border-0 !bg-amber-500 !text-white hover:!bg-amber-600 hover:!text-white">
              Import Deductions
            </Button>
            <Button icon={<ExportOutlined />} className="!rounded-sm !border-0 !bg-red-500 !text-white hover:!bg-red-600 hover:!text-white">
              Export Deductions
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
            scroll={{ x: 1100 }}
            columns={[
              { title: <PrinterOutlined />, dataIndex: "print", width: 46 },
              { title: "Setup Date", dataIndex: "setupDate", width: 150 },
              { title: "Control No.", dataIndex: "controlNo", width: 150 },
              { title: "Period", dataIndex: "period", width: 140 },
              { title: "Setup By", dataIndex: "setupBy", width: 150 },
              { title: "Status", dataIndex: "status", width: 130 },
              { title: "Posted By", dataIndex: "postedBy", width: 150 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
