import { Button, Input, Radio, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const philhealthRows = [
  {
    key: "1",
    code: "1",
    description: "Philhealth 1",
    minimumBracket: "0.00",
    maximumBracket: "10,000.00",
    employeeShare: "0.00",
    employerShare: "0.00",
    status: "Active",
  },
  {
    key: "2",
    code: "2",
    description: "Philhealth 2",
    minimumBracket: "10,000.01",
    maximumBracket: "99,999.99",
    employeeShare: "0.00",
    employerShare: "0.00",
    status: "Active",
  },
  {
    key: "3",
    code: "3",
    description: "Philhealth 3",
    minimumBracket: "100,000.00",
    maximumBracket: "999,999.99",
    employeeShare: "0.00",
    employerShare: "0.00",
    status: "Active",
  },
];

const contributionBaseOptions = [
  { key: "min", label: "Minimum Bracket" },
  { key: "max", label: "Maximum Bracket" },
  { key: "salary", label: "Salary Rate" },
];

export default function PhilhealthSetupPage() {
  const [contributionBase, setContributionBase] = useState<string | null>(null);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Premium Setup" current="PhilHealth" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 border-b border-slate-200 px-4 py-4">
            <Input placeholder="Code" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Description" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Minimum Bracket" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Maximum Bracket" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Salary Credit" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Employee Share" className="!rounded-sm !border-slate-300 !py-2" />
            <Input placeholder="Employer Share" className="!rounded-sm !border-slate-300 !py-2" />
            <Select
              placeholder="Status"
              options={[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
              ]}
              className="w-full"
            />
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <div className="mb-3 inline-flex border-t-2 border-t-sky-500 px-1 pt-2 text-[18px] font-normal text-slate-900">
              Contribution Base Option
            </div>

            <Table
              rowKey="key"
              pagination={false}
              dataSource={contributionBaseOptions}
              columns={[
                {
                  title: "",
                  dataIndex: "key",
                  width: 50,
                  render: (value) => (
                    <Radio checked={contributionBase === value} onChange={() => setContributionBase(value)} />
                  ),
                },
                { title: "Description", dataIndex: "label" },
              ]}
            />
          </div>

          <div className="flex items-center gap-2 px-4 py-3">
            <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
            <Button danger className="!rounded-sm">Cancel</Button>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="px-4 py-4">
            <Table
              rowKey="key"
              dataSource={philhealthRows}
              pagination={false}
              scroll={{ x: 920 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 80 },
                { title: "Description", dataIndex: "description", width: 170, render: (value) => <span className="text-blue-600">{value}</span> },
                { title: "Minimum Bracket", dataIndex: "minimumBracket", width: 150, align: "right" },
                { title: "Maximum Bracket", dataIndex: "maximumBracket", width: 150, align: "right" },
                { title: "Employee Share", dataIndex: "employeeShare", width: 140, align: "right" },
                { title: "Employer Share", dataIndex: "employerShare", width: 140, align: "right" },
                {
                  title: "",
                  dataIndex: "status",
                  width: 90,
                  render: (value) => <Button className="!h-8 !rounded-sm">{value}</Button>,
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
