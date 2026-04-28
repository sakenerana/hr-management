import { App, Button, Input, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialMachines = [
  { key: "1", machineNo: 1, name: "Main Office Cebu 6th floor", description: "Main Office Cebu 6th floor" },
  { key: "2", machineNo: 2, name: "Main Office Danao", description: "Main Office Danao" },
  { key: "3", machineNo: 3, name: "Main Office Cebu Clinic", description: "Main Office Cebu Clinic" },
  { key: "4", machineNo: 4, name: "Main Office Cebu 2nd floor", description: "Main Office Cebu 2nd floor" },
  { key: "5", machineNo: 5, name: "Main office Cebu Ground floor", description: "Main office Cebu Ground floor" },
  { key: "6", machineNo: 6, name: "Bohol Branch Office", description: "Bohol Branch Office" },
  { key: "7", machineNo: 7, name: "Calbayog Branch", description: "Calbayog Branch" },
  { key: "8", machineNo: 8, name: "Dumaguete Branch", description: "Dumaguete Branch" },
  { key: "9", machineNo: 9, name: "Ormoc Branch", description: "Ormoc Branch" },
  { key: "10", machineNo: 10, name: "Cagayan Branch", description: "Cagayan Branch" },
  { key: "11", machineNo: 11, name: "Barili Branch", description: "Barili Branch" },
  { key: "12", machineNo: 12, name: "Makati Branch", description: "Makati Branch" },
  { key: "13", machineNo: 13, name: "Tacloban Branch", description: "Tacloban Branch" },
];

const company = {
  label: "BrightPath HR",
  subtitle: "Corporate workforce administration for people operations, payroll, and employee services.",
};

export default function BiometricPage() {
  const { message } = App.useApp();
  const [machines, setMachines] = useState(initialMachines);
  const [form, setForm] = useState({ machineId: "", name: "", description: "" });
  const [search, setSearch] = useState("");

  const filteredMachines = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return machines;
    return machines.filter((item) => [item.machineNo, item.name, item.description].join(" ").toLowerCase().includes(term));
  }, [machines, search]);

  const columns = [
    { title: "Machine No", dataIndex: "machineNo", width: 120 },
    { title: "Name", dataIndex: "name", render: (value) => <span className="text-blue-600">{value}</span> },
    { title: "Description", dataIndex: "description" },
  ];

  const updateForm = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const resetForm = () => {
    setForm({ machineId: "", name: "", description: "" });
  };

  const handleSave = () => {
    if (!form.machineId.trim() || !form.name.trim() || !form.description.trim()) {
      message.warning("Please complete the biometric machine setup form.");
      return;
    }
    const machineNo = Number(form.machineId.trim());
    if (Number.isNaN(machineNo)) {
      message.warning("Machine ID must be a valid number.");
      return;
    }

    setMachines((current) => [
      {
        key: `${Date.now()}`,
        machineNo,
        name: form.name.trim(),
        description: form.description.trim(),
      },
      ...current,
    ]);

    resetForm();
    message.success("Biometric machine saved.");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Biometric" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-5 px-5 pb-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Machine ID</label>
              <Input value={form.machineId} onChange={(event) => updateForm("machineId", event.target.value)} placeholder="Machine ID" className="!rounded-sm" />
      </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Name</label>
              <Input value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Name" className="!rounded-sm" />
      </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">Description</label>
              <Input value={form.description} onChange={(event) => updateForm("description", event.target.value)} placeholder="Description" className="!rounded-sm" />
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
            <div className="mb-4 flex justify-end">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input value={search} onChange={(event) => setSearch(event.target.value)} className="w-[220px]" />
      </div>
            </div>

            <Table rowKey="key" dataSource={filteredMachines} columns={columns} pagination={false} scroll={{ x: 760 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
