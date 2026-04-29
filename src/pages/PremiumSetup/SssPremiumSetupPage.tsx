import { Button, Input, Select, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const pageSizeOptions = [10, 25, 50];

const sssRows = [
  { key: "1", code: "1", description: "less 4250", minimumBracket: "0.00", maximumBracket: "4,249.99", employeeShare: "180.00", employerShare: "380.00", mpf: "0.00" },
  { key: "2", code: "2", description: "4250.00 - 4749.99", minimumBracket: "4,250.00", maximumBracket: "4,749.99", employeeShare: "202.50", employerShare: "427.50", mpf: "0.00" },
  { key: "3", code: "3", description: "4750.00 - 5249.99", minimumBracket: "4,750.00", maximumBracket: "5,249.99", employeeShare: "225.00", employerShare: "475.00", mpf: "0.00" },
  { key: "4", code: "4", description: "5250.00 - 5749.99", minimumBracket: "5,250.00", maximumBracket: "5,749.99", employeeShare: "247.50", employerShare: "522.50", mpf: "0.00" },
  { key: "5", code: "5", description: "5750.00 - 6249.99", minimumBracket: "5,750.00", maximumBracket: "6,249.99", employeeShare: "270.00", employerShare: "570.00", mpf: "0.00" },
  { key: "6", code: "6", description: "6250.00 - 6749.99", minimumBracket: "6,250.00", maximumBracket: "6,749.99", employeeShare: "292.50", employerShare: "617.50", mpf: "0.00" },
  { key: "7", code: "7", description: "6750.00 - 7249.99", minimumBracket: "6,750.00", maximumBracket: "7,249.99", employeeShare: "315.00", employerShare: "665.00", mpf: "0.00" },
  { key: "8", code: "8", description: "7250.00 - 7749.99", minimumBracket: "7,250.00", maximumBracket: "7,749.99", employeeShare: "337.50", employerShare: "712.50", mpf: "0.00" },
  { key: "9", code: "9", description: "7750.00 - 8249.99", minimumBracket: "7,750.00", maximumBracket: "8,249.99", employeeShare: "360.00", employerShare: "760.00", mpf: "0.00" },
  { key: "10", code: "10", description: "8250.00 - 8749.99", minimumBracket: "8,250.00", maximumBracket: "8,749.99", employeeShare: "382.50", employerShare: "807.50", mpf: "0.00" },
];

export default function SssPremiumSetupPage() {
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Premium Setup" current="SSS Premium" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-4">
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
              <Input placeholder="MPF Employee Share" className="!rounded-sm !border-slate-300 !py-2" />
              <Input placeholder="MPF Employer Share" className="!rounded-sm !border-slate-300 !py-2" />
              <Input placeholder="Employer EC" className="!rounded-sm !border-slate-300 !py-2" />
            </div>

            <div className="flex items-center gap-2 px-4 py-3">
              <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
              <Button danger className="!rounded-sm">Cancel</Button>
            </div>
          </section>

          <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
            <div className="border-t-2 border-sky-500 px-4 py-3">
              <h2 className="mb-0 text-[18px] font-normal text-slate-900">Upload SSS Premium File</h2>
            </div>
            <div className="space-y-3 px-4 py-4">
              <p className="mb-0 text-[15px] font-semibold text-slate-800">Upload Excel File</p>
              <input type="file" className="block w-full rounded-sm border border-slate-300 bg-white px-2 py-2 text-sm" />
              <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Upload</Button>
            </div>
          </section>
        </div>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>
          <div className="px-4 py-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={pageSizeOptions.map((value) => ({ value, label: value }))}
                  className="w-[74px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
              </div>
            </div>

            <Table
              rowKey="key"
              dataSource={sssRows}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 980 }}
              columns={[
                { title: "Code", dataIndex: "code", width: 80 },
                { title: "Description", dataIndex: "description", width: 180, render: (value) => <span className="text-blue-600">{value}</span> },
                { title: "Minimum Bracket", dataIndex: "minimumBracket", width: 140, align: "right" },
                { title: "Maximum Bracket", dataIndex: "maximumBracket", width: 140, align: "right" },
                { title: "Employee Share", dataIndex: "employeeShare", width: 130, align: "right" },
                { title: "Employer Share", dataIndex: "employerShare", width: 130, align: "right" },
                { title: "Mandatory Provident Fund EE", dataIndex: "mpf", width: 170, align: "right" },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
