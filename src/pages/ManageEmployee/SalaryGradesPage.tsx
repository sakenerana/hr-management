import { App, Button, Input, InputNumber, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialGrades = [
  { key: "1", code: "1", description: "15,234.00", monthlyRate: 15234, workingDays: 26 },
  { key: "2", code: "2", description: "15,498.00", monthlyRate: 15498, workingDays: 26 },
  { key: "3", code: "3", description: "16,049.00", monthlyRate: 16049, workingDays: 26 },
  { key: "4", code: "4", description: "16,878.00", monthlyRate: 16878, workingDays: 26 },
  { key: "5", code: "5", description: "17,150.00", monthlyRate: 17150, workingDays: 26 },
  { key: "6", code: "6", description: "17,434.00", monthlyRate: 17434, workingDays: 26 },
  { key: "7", code: "7", description: "17,844.00", monthlyRate: 17844, workingDays: 26 },
  { key: "8", code: "8", description: "18,195.00", monthlyRate: 18195, workingDays: 26 },
  { key: "9", code: "9", description: "18,306.00", monthlyRate: 18306, workingDays: 26 },
  { key: "10", code: "10", description: "18,708.00", monthlyRate: 18708, workingDays: 26 },
];

const companyOptions = [
  {
    value: "cebu-cfi",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

export default function SalaryGradesPage() {
  const { message } = App.useApp();
  const [grades, setGrades] = useState(initialGrades);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    code: "",
    description: "",
    monthlyRate: null,
    workingDays: 26,
  });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredGrades = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return grades;

    return grades.filter((item) =>
      [item.code, item.description, String(item.monthlyRate), String(item.workingDays)].join(" ").toLowerCase().includes(term),
    );
  }, [grades, search]);

  const columns = [
    {
      title: "Code",
      dataIndex: "code",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "Monthly Rate",
      dataIndex: "monthlyRate",
      render: (value) => formatAmount(value),
    },
    {
      title: "Working Days",
      dataIndex: "workingDays",
      render: (value) => `${value.toFixed(2)}`,
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.code || !form.description || !form.monthlyRate || !form.workingDays) {
      message.warning("Please complete the salary grade form.");
      return;
    }

    const nextItem = {
      key: `${Date.now()}`,
      code: form.code,
      description: form.description,
      monthlyRate: Number(form.monthlyRate),
      workingDays: Number(form.workingDays),
    };

    setGrades((current) => [nextItem, ...current]);
    setForm({ code: "", description: "", monthlyRate: null, workingDays: 26 });
    message.success("Salary grade saved.");
  };

  const handleCancel = () => {
    setForm({ code: "", description: "", monthlyRate: null, workingDays: 26 });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Salary Grades" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <Input
              placeholder="Code"
              value={form.code}
              onChange={(event) => handleChange("code", event.target.value)}
              className="!rounded-sm"
            />
            <Input
              placeholder="Description"
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
              className="!rounded-sm"
            />
            <InputNumber
              placeholder="Monthly Rate"
              value={form.monthlyRate}
              onChange={(value) => handleChange("monthlyRate", value)}
              className="!w-full !rounded-sm"
              min={0}
              formatter={(value) => value ? `${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : ""}
              parser={(value) => value?.replace(/,/g, "") || ""}
            />
            <InputNumber
              placeholder="Working Days"
              value={form.workingDays}
              onChange={(value) => handleChange("workingDays", value)}
              className="!w-full !rounded-sm"
              min={0}
            />

            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="primary" onClick={handleSave} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700">
                Save
              </Button>
              <Button danger onClick={handleCancel} className="!rounded-sm">
                Cancel
              </Button>
            </div>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-sky-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">List</h2>
          </div>

          <div className="px-5 pb-5">
            <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={[10, 25, 50].map((value) => ({ value, label: value }))}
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
              dataSource={filteredGrades}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 780 }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function formatAmount(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

