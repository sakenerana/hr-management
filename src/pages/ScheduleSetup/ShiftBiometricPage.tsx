import { App, Button, Input, InputNumber, Select, Table, TimePicker } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialShifts = [
  { key: "1", name: "7:00am-1:30pm", shiftStart: "07:00:00", shiftEnd: "13:30:00", totalHours: 5.0, breakTime: 1.0 },
  { key: "2", name: "Schedule Template (Mon-Sat 08:00AM - 04:30PM ) Auto Clock Out and In in the Afternoon", shiftStart: "20:00:00", shiftEnd: "16:30:00", totalHours: 8.0, breakTime: 30.0 },
  { key: "3", name: "Shift (Mon - Sat 06:00 - 03:00 PM) Lunch Auto Clock Out/In", shiftStart: "06:00:00", shiftEnd: "15:00:00", totalHours: 8.0, breakTime: 1.0 },
  { key: "4", name: "Shift 06:30AM to 03:00PM", shiftStart: "06:30:00", shiftEnd: "15:00:00", totalHours: 9.5, breakTime: 1.0 },
  { key: "5", name: "Shift 07:30AM to 05:00PM", shiftStart: "07:30:00", shiftEnd: "17:00:00", totalHours: 1.0, breakTime: 9.5 },
  { key: "6", name: "Shift 08:00 AM - 05:00 PM Monday to Saturday", shiftStart: "08:00:00", shiftEnd: "17:00:00", totalHours: 8.0, breakTime: 1.0 },
  { key: "7", name: "Shift 08:00AM to 4:30PM", shiftStart: "08:00:00", shiftEnd: "04:30:00", totalHours: 7.3, breakTime: 30.0 },
  { key: "8", name: "Shift 08:30AM to 06:00PM", shiftStart: "08:30:00", shiftEnd: "18:00:00", totalHours: 9.5, breakTime: 1.0 },
  { key: "9", name: "Shift 09:00 AM - 05:30 PM", shiftStart: "09:00:00", shiftEnd: "17:30:00", totalHours: 8.0, breakTime: 30.0 },
  { key: "10", name: "Shift 09:00AM to 06:00PM", shiftStart: "09:00:00", shiftEnd: "18:00:00", totalHours: 8.0, breakTime: 1.0 },
];

const statusOptions = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const fetchOnlyOptions = [
  { value: "First Actual", label: "First Actual" },
  { value: "Last Actual", label: "Last Actual" },
  { value: "Nearest Log", label: "Nearest Log" },
];

const createDefaultActivities = () => ([
  { key: "clock-in-1", activity: "Clock In 1", enabled: false, timeSchedule: dayjs("16:00", "HH:mm"), fetchFrom: dayjs("16:00", "HH:mm"), fetchTo: dayjs("16:00", "HH:mm"), fetchOnly: "First Actual", auto: false },
  { key: "clock-out-1", activity: "Clock Out 1", enabled: false, timeSchedule: dayjs("16:00", "HH:mm"), fetchFrom: dayjs("16:00", "HH:mm"), fetchTo: dayjs("16:00", "HH:mm"), fetchOnly: "First Actual", auto: false },
  { key: "clock-in-2", activity: "Clock In 2", enabled: false, timeSchedule: dayjs("16:00", "HH:mm"), fetchFrom: dayjs("16:00", "HH:mm"), fetchTo: dayjs("16:00", "HH:mm"), fetchOnly: "First Actual", auto: false },
  { key: "clock-out-2", activity: "Clock Out 2", enabled: false, timeSchedule: dayjs("16:00", "HH:mm"), fetchFrom: dayjs("16:00", "HH:mm"), fetchTo: dayjs("16:00", "HH:mm"), fetchOnly: "First Actual", auto: false },
]);

const company = {
  label: "BrightPath HR",
  subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
};

export default function ShiftBiometricPage() {
  const { message } = App.useApp();
  const [shifts, setShifts] = useState(initialShifts);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    shiftStart: dayjs("16:00", "HH:mm"),
    shiftEnd: dayjs("16:00", "HH:mm"),
    totalHours: null,
    breakHours: null,
    status: "Active",
  });
  const [activities, setActivities] = useState(createDefaultActivities);

  const filteredShifts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return shifts;
    return shifts.filter((item) => [item.name, item.shiftStart, item.shiftEnd].join(" ").toLowerCase().includes(term));
  }, [shifts, search]);

  const columns = [
    { title: "Name", dataIndex: "name", render: (value) => <span className="text-blue-600">{value}</span> },
    { title: "Shift Start", dataIndex: "shiftStart" },
    { title: "Shift End", dataIndex: "shiftEnd" },
    { title: "Total Hours", dataIndex: "totalHours", render: (value) => Number(value).toFixed(2) },
    { title: "Break Time", dataIndex: "breakTime", render: (value) => Number(value).toFixed(2) },
  ];

  const handleFormChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleActivityChange = (rowKey, key, value) => {
    setActivities((current) => current.map((row) => (row.key === rowKey ? { ...row, [key]: value } : row)));
  };

  const resetForm = () => {
    setForm({
      name: "",
      shiftStart: dayjs("16:00", "HH:mm"),
      shiftEnd: dayjs("16:00", "HH:mm"),
      totalHours: null,
      breakHours: null,
      status: "Active",
    });
    setActivities(createDefaultActivities());
  };

  const handleSave = () => {
    if (!form.name.trim() || form.totalHours === null || form.breakHours === null) {
      message.warning("Please complete the biometric shift setup form.");
      return;
    }

    setShifts((current) => [
      {
        key: `${Date.now()}`,
        name: form.name.trim(),
        shiftStart: form.shiftStart.format("HH:mm:ss"),
        shiftEnd: form.shiftEnd.format("HH:mm:ss"),
        totalHours: Number(form.totalHours),
        breakTime: Number(form.breakHours),
      },
      ...current,
    ]);

    resetForm();
    message.success("Biometric shift saved.");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Shift(Biometric)" />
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

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Shift Start</label>
                <TimePicker value={form.shiftStart} onChange={(value) => handleFormChange("shiftStart", value || dayjs("16:00", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
      </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Shift End</label>
                <TimePicker value={form.shiftEnd} onChange={(value) => handleFormChange("shiftEnd", value || dayjs("16:00", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
      </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Total No. of Hours</label>
                <InputNumber value={form.totalHours} onChange={(value) => handleFormChange("totalHours", value)} placeholder="Total Hours" className="!w-full !rounded-sm" min={0} />
      </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Total No. of Break Time (Hours)</label>
                <InputNumber value={form.breakHours} onChange={(value) => handleFormChange("breakHours", value)} placeholder="Total Break Hours" className="!w-full !rounded-sm" min={0} />
      </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Status</label>
              <Select value={form.status} onChange={(value) => handleFormChange("status", value)} options={statusOptions} className="w-full" />
      </div>

            <div className="overflow-x-auto rounded-sm border border-slate-200">
              <table className="w-full min-w-[1040px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-900">
                    <th className="w-[48px] px-3 py-3"></th>
                    <th className="px-3 py-3 font-semibold">Activities</th>
                    <th className="px-3 py-3 font-semibold">Time Schedule</th>
                    <th className="px-3 py-3 font-semibold">Fetch Time Only from</th>
                    <th className="px-3 py-3 font-semibold">Fetch Time Only to</th>
                    <th className="px-3 py-3 font-semibold">Fetch Only</th>
                    <th className="px-3 py-3 font-semibold">Auto</th>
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
                        <TimePicker value={row.timeSchedule} onChange={(value) => handleActivityChange(row.key, "timeSchedule", value || dayjs("16:00", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
                      </td>
                      <td className="px-3 py-3">
                        <TimePicker value={row.fetchFrom} onChange={(value) => handleActivityChange(row.key, "fetchFrom", value || dayjs("16:00", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
                      </td>
                      <td className="px-3 py-3">
                        <TimePicker value={row.fetchTo} onChange={(value) => handleActivityChange(row.key, "fetchTo", value || dayjs("16:00", "HH:mm"))} format="hh:mm A" className="!w-full !rounded-sm" />
                      </td>
                      <td className="px-3 py-3">
                        <Select value={row.fetchOnly} onChange={(value) => handleActivityChange(row.key, "fetchOnly", value)} options={fetchOnlyOptions} className="w-full" />
                      </td>
                      <td className="px-3 py-3 text-center">
                        <input type="checkbox" checked={row.auto} onChange={(event) => handleActivityChange(row.key, "auto", event.target.checked)} />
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
