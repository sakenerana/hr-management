import { App, Button, Input, Segmented, Table } from "antd";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const initialActiveIps = [
  { key: "1", ipAddress: "110.235.132.144", description: "Main Office (Radius)", status: "remove" },
  { key: "2", ipAddress: "124.107.145.24", description: "1GBPS PLDT (MAIN)", status: "remove" },
  { key: "3", ipAddress: "122.3.105.255", description: "500MBPS PLDT", status: "remove" },
  { key: "4", ipAddress: "180.232.132.60", description: "Eastern", status: "remove" },
  { key: "5", ipAddress: "180.232.132.61", description: "Estern 2", status: "remove" },
  { key: "6", ipAddress: "cfibogosat.ddns.net", description: "DDNS MAIN BOGO BRANCH", status: "remove" },
  { key: "7", ipAddress: "cfitoledosat.ddns.net", description: "DDNS MAIN TOLEDO BRANCH", status: "remove" },
  { key: "8", ipAddress: "143.44.162.84", description: "Main Office (Converge)", status: "remove" },
  { key: "9", ipAddress: "180.232.132.61", description: "Main Office (Eastern)", status: "remove" },
  { key: "10", ipAddress: "camotessatellite.ddns.net", description: "DDNS Camotes Satellite", status: "remove" },
  { key: "11", ipAddress: "192.168.1.201", description: "Ipil Satellite", status: "remove" },
  { key: "12", ipAddress: "192.168.1.201", description: "Ozamis Satellite", status: "remove" },
  { key: "13", ipAddress: "192.168.1.201", description: "Sogod Satellite", status: "remove" },
];

const initialInactiveIps = [
  { key: "i1", ipAddress: "10.10.10.10", description: "Legacy backup gateway", status: "inactive" },
  { key: "i2", ipAddress: "old-danao.ddns.net", description: "Retired Danao fallback", status: "inactive" },
];

const company = {
  label: "Cebu CFI Community Cooperative",
  subtitle: "CFI Bldg. Capitol Compound, Capitol Site, Cebu City, Cebu 6000 Philippines",
};

export default function PublicIpAddressPage() {
  const { message } = App.useApp();
  const [activeIps, setActiveIps] = useState(initialActiveIps);
  const [inactiveIps] = useState(initialInactiveIps);
  const [form, setForm] = useState({ ipAddress: "", description: "" });
  const [tab, setTab] = useState("List");

  const visibleIps = useMemo(() => (tab === "Inactive" ? inactiveIps : activeIps), [activeIps, inactiveIps, tab]);

  const columns = [
    {
      title: "Ip Address",
      dataIndex: "ipAddress",
      render: (value) => <span className="text-blue-600">{value}</span>,
    },
    { title: "Description", dataIndex: "description" },
    {
      title: "Status",
      dataIndex: "status",
      width: 120,
      render: (_, record) => (
        tab === "List" ? (
          <Button
            danger
            size="small"
            className="!rounded-sm !border-0 !bg-red-500 !px-2 !text-[11px] !font-semibold !capitalize hover:!bg-red-600"
            onClick={() => {
              setActiveIps((current) => current.filter((item) => item.key !== record.key));
              message.success("IP address removed from active list.");
            }}
          >
            remove
          </Button>
        ) : (
          <span className="text-slate-500">inactive</span>
        )
      ),
    },
  ];

  const resetForm = () => {
    setForm({ ipAddress: "", description: "" });
  };

  const handleSave = () => {
    if (!form.ipAddress.trim() || !form.description.trim()) {
      message.warning("Please complete the public IP setup form.");
      return;
    }

    setActiveIps((current) => [
      {
        key: `${Date.now()}`,
        ipAddress: form.ipAddress.trim(),
        description: form.description.trim(),
        status: "remove",
      },
      ...current,
    ]);

    resetForm();
    setTab("List");
    message.success("Public IP address saved.");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Schedule Setup" current="Public IP Address" />
      </div>
      <div className="rounded-sm border border-slate-200 bg-[#3f7fb8] px-5 py-6 text-white shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#3f7fb8] shadow-sm">
            CFI
          </div>
          <div>
            <div className="text-[22px] font-normal md:text-[28px]">{company.label}</div>
            <div className="text-sm text-blue-50 md:text-[16px]">{company.subtitle}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-5 py-4">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Setup</h2>
          </div>

          <div className="space-y-4 px-5 py-5">
            <Input
              value={form.ipAddress}
              onChange={(event) => setForm((current) => ({ ...current, ipAddress: event.target.value }))}
              placeholder="Ip Address"
              className="!rounded-sm"
            />
            <Input
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              placeholder="Description"
              className="!rounded-sm" />
      </div>

          <div className="border-t border-slate-200 px-5 py-3">
            <div className="flex flex-wrap gap-2">
              <Button type="primary" onClick={handleSave} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700">Save</Button>
              <Button danger onClick={resetForm} className="!rounded-sm !border-0 !bg-red-500 !text-white hover:!bg-red-600">Cancel</Button>
            </div>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 pt-4">
            <Segmented options={["List", "Inactive"]} value={tab} onChange={setTab} className="public-ip-tabs" />
      </div>

          <div className="px-5 py-5">
            <Table
              rowKey="key"
              dataSource={visibleIps}
              columns={columns}
              pagination={{ pageSize: 12, position: ["bottomRight"] }}
              scroll={{ x: 760 }} />
      </div>
        </section>
      </div>
    </div>
  );
}
