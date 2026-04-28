import {
  DislikeFilled,
  FileOutlined,
  LikeFilled,
} from "@ant-design/icons";
import { Button, Input, Select, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

const sampleRows = [
  {
    key: "ot-1",
    dateFiled: "2024-02-05 10:30:50",
    name: "Alegre, Teodolo n.",
    type: "ORGOT",
    mins: "1,439.00",
    start: "01/31/2024 12:00:00am",
    end: "01/31/2024 11:59:00pm",
    breakTime: "0.00",
    reason: "Onsite Overtime",
    attachment: "NONE",
    status: "Cancelled by: Rheamae Paran",
    explanation: "Wrong setup",
  },
];

export default function AdminOvertimeApplicationsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    const byStatus = status === "All" ? sampleRows : sampleRows.filter((item) => item.status.toLowerCase().includes(status.toLowerCase()));
    if (!term) return byStatus;
    return byStatus.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search, status]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Overtime Applications" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <FileOutlined />
            <span>Overtime Applications</span>
          </h1>
          <Button icon={<FileOutlined />} className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">
            New Overtime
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
              <p className="mb-0 text-[22px] text-slate-700">No. of Records:{filteredRows.length}</p>
              <div className="flex items-center gap-2 text-[26px] text-slate-700">
                <span className="font-semibold">Status:</span>
                <Select
                  value={status}
                  onChange={setStatus}
                  options={[
                    { value: "All", label: "All" },
                    { value: "Cancelled", label: "Cancelled" },
                    { value: "Approved", label: "Approved" },
                    { value: "Pending", label: "Pending" },
                  ]}
                  className="w-[128px]"
                />
              </div>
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
            scroll={{ x: 1500 }}
            columns={[
              { title: <LikeFilled className="text-emerald-500" />, dataIndex: "approve", width: 70 },
              { title: "Date Filed", dataIndex: "dateFiled", width: 150 },
              { title: "Name", dataIndex: "name", width: 180 },
              { title: "Type", dataIndex: "type", width: 100 },
              { title: "Mins.", dataIndex: "mins", width: 120 },
              { title: "Start", dataIndex: "start", width: 170 },
              { title: "End", dataIndex: "end", width: 170 },
              { title: "Break Time", dataIndex: "breakTime", width: 120 },
              { title: "Reason", dataIndex: "reason", width: 160 },
              { title: "Attachment", dataIndex: "attachment", width: 150 },
              {
                title: "Status",
                dataIndex: "status",
                width: 220,
                render: (value: string) => (
                  <div className="flex flex-col gap-1">
                    <Tag color="red" className="w-fit !rounded-sm">
                      {value}
                    </Tag>
                    <Tag color="orange" className="w-fit !rounded-sm">
                      Cancel
                    </Tag>
                  </div>
                ),
              },
              { title: "Explanation", dataIndex: "explanation", width: 160 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
