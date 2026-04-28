import { App, Button, Input, Select, Table, TimePicker } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialSchedules = [
  { key: "1", name: "Regular Day Shift", timeIn: "08:00 AM", timeOut: "05:00 PM", status: "Active" },
  { key: "2", name: "Mid Shift", timeIn: "10:00 AM", timeOut: "07:00 PM", status: "Active" },
  { key: "3", name: "Night Shift", timeIn: "09:00 PM", timeOut: "06:00 AM", status: "Active" },
  { key: "4", name: "Saturday Skeleton", timeIn: "08:00 AM", timeOut: "12:00 PM", status: "Active" },
  { key: "5", name: "Flexible Support", timeIn: "09:00 AM", timeOut: "06:00 PM", status: "Inactive" },
];

const companyOptions = [
  {
    value: "brightpath",
    label: "BrightPath HR",
    subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
  },
];

const statusOptions = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

export default function EmployeeSchedulePage() {
  const { message } = App.useApp();
  const [schedules, setSchedules] = useState(initialSchedules);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [company] = useState(companyOptions[0].value);
  const [form, setForm] = useState({
    name: "",
    timeIn: dayjs("08:00", "HH:mm"),
    timeOut: dayjs("17:00", "HH:mm"),
    status: "Active",
  });

  const selectedCompany = companyOptions.find((item) => item.value === company) || companyOptions[0];

  const filteredSchedules = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return schedules;
    return schedules.filter((item) => [item.name, item.timeIn, item.timeOut, item.status].join(" ").toLowerCase().includes(term));
  }, [schedules, search]);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    {
      title: "Time In",
      dataIndex: "timeIn",
    },
    {
      title: "Time Out",
      dataIndex: "timeOut",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
  ];

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      message.warning("Please enter an employee schedule name.");
      return;
    }

    setSchedules((current) => [
      {
        key: `${Date.now()}`,
        name: form.name.trim(),
        timeIn: form.timeIn.format("hh:mm A"),
        timeOut: form.timeOut.format("hh:mm A"),
        status: form.status,
      },
      ...current,
    ]);

    setForm({
      name: "",
      timeIn: dayjs("08:00", "HH:mm"),
      timeOut: dayjs("17:00", "HH:mm"),
      status: "Active",
    });
    message.success("Employee schedule saved.");
  };

  const handleCancel = () => {
    setForm({
      name: "",
      timeIn: dayjs("08:00", "HH:mm"),
      timeOut: dayjs("17:00", "HH:mm"),
      status: "Active",
    });
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Employee Schedule" current="Setup" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                className="!rounded-sm" />
      </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Time In</label>
                <TimePicker
                  value={form.timeIn}
                  onChange={(value) => handleChange("timeIn", value || dayjs("08:00", "HH:mm"))}
                  format="hh:mm A"
                  className="!w-full !rounded-sm" />
      </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">Time Out</label>
                <TimePicker
                  value={form.timeOut}
                  onChange={(value) => handleChange("timeOut", value || dayjs("17:00", "HH:mm"))}
                  format="hh:mm A"
                  className="!w-full !rounded-sm" />
      </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Status</label>
              <Select
                value={form.status}
                onChange={(value) => handleChange("status", value)}
                options={statusOptions}
                className="w-full" />
      </div>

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
              dataSource={filteredSchedules}
              columns={columns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              scroll={{ x: 760 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
