import { Button, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const branchTabs = ["Admin Branch"];

const departmentRows = [
  "Balao Admin Office",
  "Beloy Group",
  "Alfredo Group",
  "Land Dev Group",
  "Admin Support",
  "Balao Security Guard",
  "Electrical & Plumbing",
  "HATCHERY",
  "PIGERY",
  "BROILER",
  "BALAO STAFF",
  "BALAO STAFF",
].map((department, index) => ({
  key: `${index + 1}`,
  department,
  duration: "",
  approver: "",
  status: "",
}));

export default function ApproverAssigningPage() {
  const [activeBranch, setActiveBranch] = useState("Admin Branch");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Application Approvers" current="Approver's Assigning" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
        </div>

        <div className="border-b border-slate-200 px-4 pb-3">
          <div className="flex flex-wrap gap-2">
            {branchTabs.map((branch) => (
              <button
                key={branch}
                type="button"
                onClick={() => setActiveBranch(branch)}
                className={[
                  "rounded-sm border px-3 py-1.5 text-sm transition",
                  activeBranch === branch
                    ? "border-slate-300 bg-white text-slate-800"
                    : "border-transparent bg-transparent text-sky-700 hover:bg-slate-50",
                ].join(" ")}
              >
                {branch}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-4">
          <h3 className="mb-4 text-[24px] font-semibold text-slate-800">{activeBranch}</h3>

          <Table
            rowKey="key"
            pagination={false}
            dataSource={departmentRows}
            columns={[
              { title: "", dataIndex: "blank", width: 50, render: () => null },
              { title: "Department", dataIndex: "department", width: 260 },
              { title: "Duration", dataIndex: "duration", width: 210 },
              { title: "Approver", dataIndex: "approver", width: 260 },
              { title: "Status", dataIndex: "status", width: 200 },
              { title: "", dataIndex: "blank2", width: 50, render: () => null },
            ]}
          />
        </div>

        <div className="border-t border-slate-200 px-4 py-3">
          <Button className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">
            Save
          </Button>
        </div>
      </section>
    </div>
  );
}
