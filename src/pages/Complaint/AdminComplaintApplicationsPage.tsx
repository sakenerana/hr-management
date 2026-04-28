import { DislikeFilled, FileOutlined, LikeFilled, PrinterOutlined } from "@ant-design/icons";
import { Button, Checkbox, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

export default function AdminComplaintApplicationsPage() {
  const [pageSize, setPageSize] = useState(10);
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const rows: any[] = [];

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    const byStatus = status === "All" ? rows : rows.filter((item) => item.status === status);
    const byDepartment = department === "All" ? byStatus : byStatus.filter((item) => item.department === department);
    if (!term) return byDepartment;
    return byDepartment.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [department, rows, search, status]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Complaint Applications" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <FileOutlined />
            <span>Complaint Applications</span>
          </h1>
        </div>

        <div className="px-4 py-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Button icon={<PrinterOutlined />} className="!rounded-sm !border-0 !bg-sky-500 !text-white hover:!bg-sky-600 hover:!text-white">
              Print
            </Button>
            <div className="flex items-center gap-2">
              <Button icon={<LikeFilled />} className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
                Approve
              </Button>
              <Button icon={<DislikeFilled />} className="!rounded-sm !border-0 !bg-red-500 !text-white hover:!bg-red-600 hover:!text-white">
                Disapprove
              </Button>
            </div>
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
              <div className="flex flex-wrap items-center gap-3 text-[26px] text-slate-700">
                <span className="font-semibold">Department:</span>
                <Select
                  value={department}
                  onChange={setDepartment}
                  options={[{ value: "All", label: "All" }]}
                  className="w-[250px]"
                />
                <span className="font-semibold">Status:</span>
                <Select
                  value={status}
                  onChange={setStatus}
                  options={[
                    { value: "All", label: "All" },
                    { value: "Approved", label: "Approved" },
                    { value: "Pending", label: "Pending" },
                    { value: "Disapproved", label: "Disapproved" },
                  ]}
                  className="w-[120px]"
                />
              </div>
              <div className="flex items-center gap-2 text-base text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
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
              {
                title: <Checkbox checked={false} />,
                dataIndex: "checked",
                width: 70,
                render: () => <Checkbox checked={false} />,
              },
              { title: "Date Filed", dataIndex: "dateFiled", width: 180 },
              { title: "Name", dataIndex: "name", width: 210 },
              { title: "Complaint Type", dataIndex: "complaintType", width: 230 },
              { title: "Details", dataIndex: "details", width: 220 },
              { title: "Status", dataIndex: "status", width: 160 },
              { title: "Print", dataIndex: "print", width: 140 },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
