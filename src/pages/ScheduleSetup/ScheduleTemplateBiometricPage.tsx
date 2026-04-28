import { App, Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const shiftOptions = [
  { value: "No Schedule", label: "No Schedule" },
  { value: "Shift 06:30 AM - 03:00 PM", label: "Shift 06:30 AM - 03:00 PM" },
  { value: "Shift 07:00 AM - 04:00 PM", label: "Shift 07:00 AM - 04:00 PM" },
  { value: "Shift 07:30 AM - 05:00 PM", label: "Shift 07:30 AM - 05:00 PM" },
  { value: "Shift 08:00 AM - 04:30 PM", label: "Shift 08:00 AM - 04:30 PM" },
  { value: "Shift 08:30 AM - 06:00 PM", label: "Shift 08:30 AM - 06:00 PM" },
  { value: "Shift 09:00 AM - 06:00 PM", label: "Shift 09:00 AM - 06:00 PM" },
];

const initialTemplates = [
  { key: "1", name: "Schedule Template ( Mon-Sat 7:00 AM - 4:00PM)" },
  { key: "2", name: "Schedule Template ( Mon-Fri 06:30 AM - 03:00 PM ) and ( Sat 6:00 AM - 12:00 PM )" },
  { key: "3", name: "Schedule Template ( Mon-Fri 07:30 AM - 05:00 PM ) and ( Sat 07:30 AM - 05:00PM )" },
  { key: "4", name: "Schedule Template ( Mon-Fri 08:30 AM - 06:00 PM ) and ( Sat 08:30 AM - 03:00PM )" },
  { key: "5", name: "Schedule Template ( Mon-Sat 08:00AM - 04:30PM)" },
  { key: "6", name: "Schedule Template ( Mon-Sat 09:00 AM - 06:00 PM )" },
  { key: "7", name: "Schedule Template ( MWF 8:00AM - 5:30PM , TTH 9:30AM - 7:00PM & SAT 9:30AM - 4:00PM )" },
  { key: "8", name: "Schedule Template ( M - TH (8:00 AM - 6:30 PM) & Friday (8:00 AM - 7:00 PM))" },
  { key: "9", name: "Schedule Template (Mon (8:00 AM - 7:00 PM) & Tue - Fri (8:00 AM - 5:30 PM) & Sat (8:00 AM - 12:00 PM))" },
  { key: "10", name: "Schedule Template (Mon - Sat 06:00 - 03:00 PM) Lunch Auto Clock Out/In" },
  { key: "11", name: "Schedule Template (Mon- Fri 7:30 AM - 4:00 AM) and SAT (7:00 AM - 3:30 PM)" },
];

const company = {
  label: "BrightPath HR",
  subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
};

const createDefaultDays = () =>
  daysOfWeek.map((day) => ({
    key: day.toLowerCase(),
    day,
    shiftOne: "No Schedule",
    shiftTwo: "No Schedule",
  }));

export default function ScheduleTemplateBiometricPage() {
  const { message } = App.useApp();
  const [templates, setTemplates] = useState(initialTemplates);
  const [pageSize, setPageSize] = useState(50);
  const [search, setSearch] = useState("");
  const [leftSearch, setLeftSearch] = useState("");
  const [templateName, setTemplateName] = useState("");
  const [templateDays, setTemplateDays] = useState(createDefaultDays);

  const filteredTemplates = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return templates;
    return templates.filter((item) => item.name.toLowerCase().includes(term));
  }, [templates, search]);

  const visibleRows = useMemo(() => {
    const term = leftSearch.trim().toLowerCase();
    if (!term) return templateDays;
    return templateDays.filter((row) => [row.day, row.shiftOne, row.shiftTwo].join(" ").toLowerCase().includes(term));
  }, [templateDays, leftSearch]);

  const updateRow = (rowKey, key, value) => {
    setTemplateDays((current) => current.map((row) => (row.key === rowKey ? { ...row, [key]: value } : row)));
  };

  const resetForm = () => {
    setTemplateName("");
    setLeftSearch("");
    setTemplateDays(createDefaultDays());
  };

  const buildTemplateLabel = () => {
    const configuredDays = templateDays.filter((row) => row.shiftOne !== "No Schedule" || row.shiftTwo !== "No Schedule");
    if (!configuredDays.length) {
      return templateName.trim();
    }

    const detail = configuredDays
      .map((row) => {
        const shifts = [row.shiftOne, row.shiftTwo].filter((value) => value !== "No Schedule");
        return `${row.day} ${shifts.join(" / ")}`;
      })
      .join(" | ");

    return `${templateName.trim()} (${detail})`;
  };

  const handleSave = () => {
    if (!templateName.trim()) {
      message.warning("Please provide a schedule template biometric name.");
      return;
    }

    setTemplates((current) => [
      {
        key: `${Date.now()}`,
        name: buildTemplateLabel(),
      },
      ...current,
    ]);

    resetForm();
    message.success("Biometric schedule template saved.");
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Schedule Template (Biometric)" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input value={templateName} onChange={(event) => setTemplateName(event.target.value)} placeholder="Name" className="!rounded-sm" />
      </div>

            <div className="flex justify-end">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={leftSearch} onChange={(event) => setLeftSearch(event.target.value)} className="w-[180px]" />
      </div>
            </div>

            <div className="overflow-x-auto rounded-sm border border-slate-200">
              <table className="w-full min-w-[860px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-900">
                    <th className="w-[110px] px-3 py-3 font-semibold">Days</th>
                    <th className="px-3 py-3 font-semibold">Shift 1</th>
                    <th className="px-3 py-3 font-semibold">Shift 2</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr key={row.key} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-3 py-3 text-slate-900">{row.day}</td>
                      <td className="px-3 py-3">
                        <Select value={row.shiftOne} onChange={(value) => updateRow(row.key, "shiftOne", value)} options={shiftOptions} className="w-full" />
                      </td>
                      <td className="px-3 py-3">
                        <Select value={row.shiftTwo} onChange={(value) => updateRow(row.key, "shiftTwo", value)} options={shiftOptions} className="w-full" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="primary" onClick={handleSave} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700">Save</Button>
              <Button danger onClick={resetForm} className="!rounded-sm">Cancel</Button>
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
                <Select value={pageSize} onChange={setPageSize} options={[10, 25, 50].map((value) => ({ value, label: value }))} className="w-[76px]" />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
      </div>
            </div>

            <Table rowKey="key" dataSource={filteredTemplates} columns={columns} pagination={{ pageSize, position: ["bottomRight"] }} scroll={{ x: 720 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
