import {
  DislikeFilled,
  FileOutlined,
  LikeFilled,
  PrinterOutlined,
} from "@ant-design/icons";
import { Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function AdminAdvancesApplicationsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const rows: any[] = [];

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Advances Applications" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <FileOutlined />
            <span>Advances Applications</span>
          </h1>
          <Button icon={<FileOutlined />} className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">
            New Advances
          </Button>
        </div>

        <div className="px-4 py-4">
          <div className="mb-3 flex flex-wrap items-center justify-end gap-2">
            <Button icon={<LikeFilled />} className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
              Approve
            </Button>
            <Button icon={<DislikeFilled />} className="!rounded-sm !border-0 !bg-red-500 !text-white hover:!bg-red-600 hover:!text-white">
              Disapprove
            </Button>
          </div>

          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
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

            <div className="flex flex-col items-end gap-2">
              <p className="mb-0 text-[22px] text-slate-700">No. of Records:0</p>
              <div className="flex items-center gap-2 text-base text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
              </div>
            </div>
          </div>

          <Table
            rowKey="key"
            size="small"
            dataSource={filteredRows}
            pagination={{ pageSize, position: ["bottomRight"] }}
            locale={{ emptyText: "No data available in table" }}
            scroll={{ x: 1300 }}
            columns={[
              { title: <PrinterOutlined />, dataIndex: "print", width: 70 },
              { title: <LikeFilled className="text-emerald-500" />, dataIndex: "approve", width: 70 },
              { title: "Date Filed", dataIndex: "dateFiled", width: 160 },
              { title: "Control No.", dataIndex: "controlNo", width: 170 },
              { title: "Name", dataIndex: "name", width: 170 },
              { title: "Type", dataIndex: "type", width: 110 },
              { title: "Amount", dataIndex: "amount", width: 140 },
              { title: "Unliquidated Amount", dataIndex: "unliquidatedAmount", width: 230 },
              { title: "Reason", dataIndex: "reason", width: 150 },
              { title: "Status", dataIndex: "status", width: 120 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
