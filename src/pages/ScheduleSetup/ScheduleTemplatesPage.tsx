import { App, Button, Input, InputNumber, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const shiftOptions = [
  { value: "No Schedule", label: "No Schedule" },
  { value: "Shift 06:00 AM - 03:00 PM", label: "Shift 06:00 AM - 03:00 PM" },
  { value: "Shift 08:00 AM - 04:30 PM", label: "Shift 08:00 AM - 04:30 PM" },
  { value: "Shift 08:30 AM - 05:30 PM", label: "Shift 08:30 AM - 05:30 PM" },
  { value: "Shift 09:00 AM - 06:00 PM", label: "Shift 09:00 AM - 06:00 PM" },
  { value: "Shift 07:00 AM - 04:30 PM", label: "Shift 07:00 AM - 04:30 PM" },
];

const initialTemplates = [
  { key: "1", name: "Schedule Template ( Mon-Fri 08:30 AM - 06:00 PM ) and ( Sat 08:30 AM - 03:00PM )" },
  { key: "2", name: "Schedule Template ( MWF 8:00AM - 5:30PM , TTH 9:30AM - 7:00PM & SAT 9:30AM - 4:00PM )" },
  { key: "3", name: "Schedule Template ( M - TH (8:00 AM - 6:30 PM) & Friday (8:00 AM - 7:00 PM) )" },
  { key: "4", name: "Schedule Template ( Mon (8:00 AM - 7:00 PM) & Tue - Fri (8:00 AM - 5:30 PM) & Sat (8:00 AM - 12:00 PM))" },
  { key: "5", name: "Schedule Template ( Mon - Sat 06:00 - 03:00 PM )" },
  { key: "6", name: "Schedule Template ( Mon - Sat 08:30AM - 05:30PM )" },
  { key: "7", name: "Schedule Template ( Mon-Fri 07:30AM - 04:00PM and Sat 07:00AM - 3:30PM )" },
  { key: "8", name: "Schedule Template ( Mon-Fri 08:00AM - 05:00PM and Sunday 08:00AM - 5:00PM )" },
  { key: "9", name: "Schedule Template ( Mon-Fri 08:00AM - 05:30PM and Sat 08:30AM - 3:00PM )" },
  { key: "10", name: "Schedule Template ( Mon-Fri 7:00am-4:30pm Sat 7:00am-1:30pm )" },
  { key: "11", name: "Schedule Template ( Mon-Fri 8:00AM-05:00PM ) and ( Sat 8:30AM-04:00PM )" },
  { key: "12", name: "Schedule Template ( Mon-Sat 08:00AM - 04:30PM )" },
];

const company = {
  label: "BrightPath HR",
  subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
};

const createDefaultDays = () =>
  daysOfWeek.map((day) => ({
    key: day.toLowerCase(),
    day,
    shift: "No Schedule",
    addHours: null,
  }));

export default function ScheduleTemplatesPage() {
  const { message } = App.useApp();
  const [templates, setTemplates] = useState(initialTemplates);
  const [pageSize, setPageSize] = useState(50);
  const [search, setSearch] = useState("");
  const [templateName, setTemplateName] = useState("");
  const [templateDays, setTemplateDays] = useState(createDefaultDays);

  const filteredTemplates = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return templates;
    return templates.filter((item) => item.name.toLowerCase().includes(term));
  }, [templates, search]);

  const handleDayChange = (rowKey, key, value) => {
    setTemplateDays((current) => current.map((row) => (row.key === rowKey ? { ...row, [key]: value } : row)));
  };

  const handleCancel = () => {
    setTemplateName("");
    setTemplateDays(createDefaultDays());
  };

  const buildTemplateLabel = () => {
    const activeDays = templateDays.filter((row) => row.shift !== "No Schedule");
    if (!activeDays.length) {
      return templateName.trim();
    }

    const segments = activeDays.map((row) => {
      const extras = row.addHours ? ` +${Number(row.addHours).toFixed(1)} hrs` : "";
      return `${row.day} ${row.shift}${extras}`;
    });

    return `${templateName.trim()} (${segments.join(" | ")})`;
  };

  const handleSave = () => {
    if (!templateName.trim()) {
      message.warning("Please provide a schedule template name.");
      return;
    }

    setTemplates((current) => [
      {
        key: `${Date.now()}`,
        name: buildTemplateLabel(),
      },
      ...current,
    ]);

    handleCancel();
    message.success("Schedule template saved.");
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
        <AppBreadcrumb parent="Schedule Setup" current="Schedule Templates" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input value={templateName} onChange={(event) => setTemplateName(event.target.value)} placeholder="Name" className="!rounded-sm" />
      </div>

            <div className="overflow-x-auto rounded-sm border border-slate-200">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-900">
                    <th className="w-[140px] px-3 py-3 font-semibold">Days</th>
                    <th className="px-3 py-3 font-semibold">Shift</th>
                    <th className="w-[150px] px-3 py-3 font-semibold">Add Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {templateDays.map((row) => (
                    <tr key={row.key} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-3 py-3 text-slate-900">{row.day}</td>
                      <td className="px-3 py-3">
                        <Select value={row.shift} onChange={(value) => handleDayChange(row.key, "shift", value)} options={shiftOptions} className="w-full" />
                      </td>
                      <td className="px-3 py-3">
                        <InputNumber
                          value={row.addHours}
                          onChange={(value) => handleDayChange(row.key, "addHours", value)}
                          placeholder="0"
                          min={0}
                          step={0.5}
                          className="!w-full !rounded-sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="primary" onClick={handleSave} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700">Save</Button>
              <Button danger onClick={handleCancel} className="!rounded-sm">Cancel</Button>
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
