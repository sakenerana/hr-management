import { App, Button, Checkbox, DatePicker, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const branchOptions = [
  "Talibon",
  "Jagna",
  "Sogod",
  "San Carlos",
  "Kabankalan",
  "Tagum",
  "Pagadian",
  "Borongan",
];

const holidayTypeOptions = [
  { value: "Regular Holiday", label: "Regular Holiday" },
  { value: "Special Non-Working Holiday", label: "Special Non-Working Holiday" },
  { value: "Special Local Holiday", label: "Special Local Holiday" },
];

const dayOptionChoices = [
  { value: "WHOLEDAY", label: "WHOLEDAY" },
  { value: "HALFDAY AM", label: "HALFDAY AM" },
  { value: "HALFDAY PM", label: "HALFDAY PM" },
];

const initialBranchAssignments = branchOptions.map((branch) => ({
  key: branch.toLowerCase().replace(/\s+/g, "-"),
  branch,
  selected: false,
  option: "WHOLEDAY",
}));

const initialHolidays = [
  { key: "1", itemName: "Eid'l Fitr (Feast of Ramadan)", year: 2026, date: "03/20/2026", dayOption: "WHOLEDAY" },
  { key: "2", itemName: "Chinese New Year (Special Non-Working Holiday)", year: 2026, date: "02/17/2026", dayOption: "WHOLEDAY" },
  { key: "3", itemName: "Pasalamat festival 2026 - Pagadian Satellite (Proclamation No. 1123)", year: 2026, date: "01/19/2026", dayOption: "WHOLEDAY" },
  { key: "4", itemName: "Isra Wal Mi'raj - Muslim Legal Holiday (Presidential Decree No. 1083)", year: 2026, date: "01/16/2026", dayOption: "WHOLEDAY" },
  { key: "5", itemName: "New Year's Day (Regular Holiday)", year: 2026, date: "01/01/2026", dayOption: "WHOLEDAY" },
  { key: "6", itemName: "Last Day of the Year (Special Non-Working Holiday)", year: 2026, date: "12/31/2025", dayOption: "WHOLEDAY" },
  { key: "7", itemName: "Rizal Day (Regular Holiday)", year: 2026, date: "12/30/2025", dayOption: "WHOLEDAY" },
  { key: "8", itemName: "CHRISTMAS DAY (REGULAR HOLIDAY)", year: 2025, date: "12/25/2025", dayOption: "WHOLEDAY" },
  { key: "9", itemName: "CHRISTMAS EVE (SPECIAL NON-WORKING HOLIDAY)", year: 2025, date: "12/24/2025", dayOption: "WHOLEDAY" },
  { key: "10", itemName: "FEAST OF THE IMMACULATE CONCEPTION OF MARY (SPECIAL NON-WORKING HOLIDAY)", year: 2025, date: "12/08/2025", dayOption: "WHOLEDAY" },
  { key: "11", itemName: "Birth Anniversary of Godofredo P. Ramos, the \"Father of Aklan\"", year: 2025, date: "11/08/2025", dayOption: "WHOLEDAY" },
  { key: "12", itemName: "KALIBO FOUNDATION DAY", year: 2025, date: "11/03/2025", dayOption: "WHOLEDAY" },
];

const company = {
  label: "BrightPath HR",
  subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
};

export default function HolidayPage() {
  const { message } = App.useApp();
  const [holidays, setHolidays] = useState(initialHolidays);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    year: "2026",
    date: null,
    name: "",
    type: undefined,
    employeeStatus: "",
  });
  const [branchAssignments, setBranchAssignments] = useState(initialBranchAssignments);

  const filteredHolidays = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return holidays;
    return holidays.filter((item) => [item.itemName, item.year, item.date, item.dayOption].join(" ").toLowerCase().includes(term));
  }, [holidays, search]);

  const columns = [
    { title: "Item Name", dataIndex: "itemName", render: (value) => <span className="text-blue-600">{value}</span> },
    { title: "Year", dataIndex: "year", width: 90 },
    { title: "Date", dataIndex: "date", width: 110 },
    { title: "Day Option", dataIndex: "dayOption", width: 120 },
  ];

  const updateForm = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const updateBranchAssignment = (rowKey, key, value) => {
    setBranchAssignments((current) => current.map((item) => (item.key === rowKey ? { ...item, [key]: value } : item)));
  };

  const resetForm = () => {
    setForm({
      year: "2026",
      date: null,
      name: "",
      type: undefined,
      employeeStatus: "",
    });
    setBranchAssignments(initialBranchAssignments);
  };

  const handleSave = () => {
    if (!form.year || !form.date || !form.name.trim() || !form.type) {
      message.warning("Please complete the holiday setup fields.");
      return;
    }

    const selectedBranch = branchAssignments.find((item) => item.selected);

    setHolidays((current) => [
      {
        key: `${Date.now()}`,
        itemName: form.name.trim(),
        year: Number(form.year),
        date: form.date.format("MM/DD/YYYY"),
        dayOption: selectedBranch?.option || "WHOLEDAY",
      },
      ...current,
    ]);

    resetForm();
    message.success("Holiday saved.");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Holiday" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Year</label>
              <Input value={form.year} onChange={(event) => updateForm("year", event.target.value)} className="!rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Date</label>
              <DatePicker value={form.date} onChange={(value) => updateForm("date", value)} placeholder="Holiday start date" format="MM/DD/YYYY" className="!w-full !rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Name" className="!rounded-sm" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Type</label>
              <Select value={form.type} onChange={(value) => updateForm("type", value)} options={holidayTypeOptions} className="w-full" />
      </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Employee Status <span className="text-xs font-medium text-red-500">(Note! Leaving this blank will include all employee statuses.)</span>
              </label>
              <Input value={form.employeeStatus} onChange={(event) => updateForm("employeeStatus", event.target.value)} className="!rounded-sm" />
      </div>

            <div className="space-y-3 pt-1">
              {branchAssignments.map((assignment) => (
                <div key={assignment.key} className="grid grid-cols-[auto_minmax(0,1fr)_290px] items-center gap-4">
                  <Checkbox checked={assignment.selected} onChange={(event) => updateBranchAssignment(assignment.key, "selected", event.target.checked)} />
                  <div className="text-sm font-semibold uppercase tracking-[0.02em] text-slate-800">{assignment.branch}</div>
                  <Select value={assignment.option} onChange={(value) => updateBranchAssignment(assignment.key, "option", value)} options={dayOptionChoices} className="w-full" />
      </div>
              ))}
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

            <Table rowKey="key" dataSource={filteredHolidays} columns={columns} pagination={{ pageSize, position: ["bottomRight"] }} scroll={{ x: 760 }} />
      </div>
        </section>
      </div>
    </div>
  );
}

