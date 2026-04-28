import { App, Button, Input, InputNumber, Select, Table, TimePicker } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialShifts = [
  { key: "1", name: "Shift 06:00 AM - 03:00 PM", shiftStart: "06:00:00", shiftEnd: "15:00:00", workHours: 8.0, breakTime: 1.0 },
  { key: "2", name: "Shift 06:00 AM - 12:00 PM", shiftStart: "06:00:00", shiftEnd: "12:00:00", workHours: 6.0, breakTime: 0.0 },
  { key: "3", name: "Shift 06:30 AM - 03:00 PM", shiftStart: "06:30:00", shiftEnd: "15:00:00", workHours: 8.5, breakTime: 1.0 },
  { key: "4", name: "Shift 07:30 AM - 05:00 PM", shiftStart: "07:30:00", shiftEnd: "17:00:00", workHours: 9.5, breakTime: 1.0 },
  { key: "5", name: "Shift 08:00 AM - 04:30 PM", shiftStart: "08:00:00", shiftEnd: "16:30:00", workHours: 8.0, breakTime: 0.5 },
  { key: "6", name: "Shift 08:30 AM - 03:00 PM", shiftStart: "08:30:00", shiftEnd: "15:00:00", workHours: 6.5, breakTime: 1.0 },
  { key: "7", name: "Shift 08:30 AM - 06:00 PM", shiftStart: "08:30:00", shiftEnd: "18:00:00", workHours: 9.5, breakTime: 1.0 },
  { key: "8", name: "Shift 08:30 AM - 03:00 PM (FINAL)", shiftStart: "08:30:00", shiftEnd: "15:00:00", workHours: 6.5, breakTime: 1.0 },
  { key: "9", name: "Shift 09:00 AM - 12:00 PM", shiftStart: "09:00:00", shiftEnd: "18:00:00", workHours: 9.0, breakTime: 1.0 },
  { key: "10", name: "Shift 09:00 AM - 06:00 PM", shiftStart: "09:00:00", shiftEnd: "18:00:00", workHours: 8.0, breakTime: 1.0 },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

const adjustOptions = [
  { value: "None", label: "None" },
  { value: "Time In", label: "Time In" },
  { value: "Time Out", label: "Time Out" },
];

const createDefaultActivities = () => ([
  { key: "clock-in-1", activity: "Clock In 1", enabled: false, timeSchedule: dayjs("15:45", "HH:mm"), timeWithin: dayjs("15:45", "HH:mm"), adjustTo: "None" },
  { key: "clock-out-1", activity: "Clock Out 1", enabled: false, timeSchedule: dayjs("15:45", "HH:mm"), timeWithin: dayjs("15:45", "HH:mm"), adjustTo: "None" },
  { key: "clock-in-2", activity: "Clock In 2", enabled: false, timeSchedule: dayjs("15:45", "HH:mm"), timeWithin: dayjs("15:45", "HH:mm"), adjustTo: "None" },
  { key: "clock-out-2", activity: "Clock Out 2", enabled: false, timeSchedule: dayjs("15:45", "HH:mm"), timeWithin: dayjs("15:45", "HH:mm"), adjustTo: "None" },
]);

export default function ShiftsPage() {
  const { message } = App.useApp();
  const [shifts, setShifts] = useState(initialShifts);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    name: "",
    shiftStart: dayjs("15:45", "HH:mm"),
    shiftEnd: dayjs("15:45", "HH:mm"),
    totalHours: null,
    breakHours: null,
  });
  const [activities, setActivities] = useState(createDefaultActivities);

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredShifts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return shifts;
    return shifts.filter((item) => [item.name, item.shiftStart, item.shiftEnd].join(" ").toLowerCase().includes(term));
  }, [shifts, search]);

  const columns = [
    { title: "Name", dataIndex: "name", render: (value) => <span className="text-blue-600">{value}</span> },
    { title: "Shift Start", dataIndex: "shiftStart" },
    { title: "Shift End", dataIndex: "shiftEnd" },
    { title: "Work Hours", dataIndex: "workHours", render: (value) => value.toFixed(2) },
    { title: "Break Time", dataIndex: "breakTime", render: (value) => value.toFixed(2) },
  ];

  const handleFormChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleActivityChange = (rowKey, key, value) => {
    setActivities((current) => current.map((row) => (row.key === rowKey ? { ...row, [key]: value } : row)));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.totalHours || form.breakHours === null) {
      message.warning("Please complete the shift setup form.");
      return;
    }

    setShifts((current) => [
      {
        key: `${Date.now()}`,
        name: form.name.trim(),
        shiftStart: form.shiftStart.format("HH:mm:ss"),
        shiftEnd: form.shiftEnd.format("HH:mm:ss"),
        workHours: Number(form.totalHours),
        breakTime: Number(form.breakHours),
      },
      ...current,
    ]);

    setForm({
      name: "",
      shiftStart: dayjs("15:45", "HH:mm"),
      shiftEnd: dayjs("15:45", "HH:mm"),
      totalHours: null,
      breakHours: null,
    });
    setActivities(createDefaultActivities());
    message.success("Shift saved.");
  };

  const handleCancel = () => {
    setForm({
      name: "",
      shiftStart: dayjs("15:45", "HH:mm"),
      shiftEnd: dayjs("15:45", "HH:mm"),
      totalHours: null,
      breakHours: null,
    });
    setActivities(createDefaultActivities());
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Shifts" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input value={form.name} onChange={(event) => handleFormChange("name", event.target.value)} placeholder="Name" className="!rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Shift Start</label>
              <TimePicker value={form.shiftStart} onChange={(value) => handleFormChange("shiftStart", value || dayjs("15:45", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Shift End</label>
              <TimePicker value={form.shiftEnd} onChange={(value) => handleFormChange("shiftEnd", value || dayjs("15:45", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Total No. of Work Hours</label>
              <InputNumber value={form.totalHours} onChange={(value) => handleFormChange("totalHours", value)} placeholder="Total Hours" className="!w-full !rounded-sm" min={0} />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Total No. of Break Time (Hours)</label>
              <InputNumber value={form.breakHours} onChange={(value) => handleFormChange("breakHours", value)} placeholder="Total Break Hours" className="!w-full !rounded-sm" min={0} />
      </div>

            <div className="overflow-x-auto rounded-sm border border-slate-200">
              <table className="w-full min-w-[860px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-900">
                    <th className="w-[48px] px-3 py-3"></th>
                    <th className="px-3 py-3 font-semibold">Activities</th>
                    <th className="px-3 py-3 font-semibold">Time Schedule</th>
                    <th className="px-3 py-3 font-semibold">Time Within</th>
                    <th className="px-3 py-3 font-semibold">Adjust To</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((row) => (
                    <tr key={row.key} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-3 py-3">
                        <input type="checkbox" checked={row.enabled} onChange={(event) => handleActivityChange(row.key, "enabled", event.target.checked)} />
                      </td>
                      <td className="px-3 py-3 text-slate-900">{row.activity}</td>
                      <td className="px-3 py-3">
                        <TimePicker value={row.timeSchedule} onChange={(value) => handleActivityChange(row.key, "timeSchedule", value || dayjs("15:45", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
                      </td>
                      <td className="px-3 py-3">
                        <TimePicker value={row.timeWithin} onChange={(value) => handleActivityChange(row.key, "timeWithin", value || dayjs("15:45", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
                      </td>
                      <td className="px-3 py-3">
                        <Select value={row.adjustTo} onChange={(value) => handleActivityChange(row.key, "adjustTo", value)} options={adjustOptions} className="w-full" />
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
                <Select value={pageSize} onChange={setPageSize} options={[10, 25, 50].map((value) => ({ value, label: value }))} className="w-[74px]" />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[200px]" />
      </div>
            </div>

            <Table rowKey="key" dataSource={filteredShifts} columns={columns} pagination={{ pageSize, position: ["bottomRight"] }} scroll={{ x: 860 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
