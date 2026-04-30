import {
  PlusOutlined,
  PrinterOutlined,
} from "@ant-design/icons";
import { Button, Input, Select, Table, Tag } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const subscriptionRows = [
  {
    key: "SUB-00004",
    account: "000004",
    packageType: "Business",
    company: "Golden Garfields Development Corporation",
    employees: 342,
    email: "goldengarfield@gmail.com",
    contact: "Rheamae Paran",
    renewalDate: "2026-08-14",
    status: "Active",
  },
  {
    key: "SUB-00011",
    account: "000011",
    packageType: "Enterprise",
    company: "Northbridge Logistics Group",
    employees: 914,
    email: "ops@northbridgegroup.com",
    contact: "Elena Park",
    renewalDate: "2026-06-01",
    status: "Active",
  },
  {
    key: "SUB-00016",
    account: "000016",
    packageType: "Starter",
    company: "Verde Retail Holdings",
    employees: 67,
    email: "billing@verde-retail.io",
    contact: "Milo Gray",
    renewalDate: "2026-05-03",
    status: "Trial",
  },
  {
    key: "SUB-00019",
    account: "000019",
    packageType: "Business",
    company: "Eastline Medical Services",
    employees: 258,
    email: "finance@eastlinemedical.com",
    contact: "Kendra Yu",
    renewalDate: "2026-04-30",
    status: "At Risk",
  },
];

const statusTone = {
  Active: "green",
  Trial: "blue",
  "At Risk": "orange",
};

export default function SubscriptionsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pageSize, setPageSize] = useState(10);

  const counters = useMemo(
    () => ({
      Active: subscriptionRows.filter((item) => item.status === "Active").length,
      Trial: subscriptionRows.filter((item) => item.status === "Trial").length,
      "At Risk": subscriptionRows.filter((item) => item.status === "At Risk").length,
      All: subscriptionRows.length,
    }),
    [],
  );

  const statusTabs = [
    { key: "All", label: "All", value: counters.All },
    { key: "Active", label: "Active", value: counters.Active },
    { key: "Trial", label: "Trial", value: counters.Trial },
    { key: "At Risk", label: "At Risk", value: counters["At Risk"] },
  ];

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();

    return subscriptionRows.filter((item) => {
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        term.length === 0 ||
        [item.account, item.packageType, item.company, item.email, item.contact].join(" ").toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-2 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Subscriptions" current="List" />
      </div>

      <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-0 overflow-hidden rounded-sm border border-slate-200">
            {statusTabs.map((item) => {
              const active = statusFilter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setStatusFilter(item.key)}
                  className={`leave-status-tab !gap-2 !px-3 !py-2 !text-[13px] ${active ? "leave-status-tab-active" : ""}`}
                >
                  <span className="leave-status-count">{item.value}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate("/subscriptions/new")}
              className="!h-9 !rounded-md !bg-green-600 !px-3.5 hover:!bg-green-700"
            >
              Create New
            </Button>
            <Button icon={<PrinterOutlined />} className="!h-9 !rounded-md !px-3.5">
              Print
            </Button>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-[180px]"
                allowClear
              />
            </div>
          </div>

          <Table
            rowKey="key"
            dataSource={filteredRows}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: 1250 }}
            columns={[
              {
                title: "Account",
                dataIndex: "account",
                width: 110,
                render: (value) => <span className="font-medium text-slate-700">{value}</span>,
              },
              {
                title: "Package Type",
                dataIndex: "packageType",
                width: 130,
                render: (value) => <span className="font-medium text-blue-700">{value}</span>,
              },
              {
                title: "Company Name",
                dataIndex: "company",
                width: 320,
                render: (value) => <span className="font-medium text-slate-900">{value}</span>,
              },
              {
                title: "No. of Employees",
                dataIndex: "employees",
                width: 140,
                align: "right",
                render: (value) => value.toLocaleString(),
              },
              {
                title: "Email",
                dataIndex: "email",
                width: 230,
                render: (value) => <span className="text-slate-600">{value}</span>,
              },
              {
                title: "Contact Person",
                dataIndex: "contact",
                width: 170,
              },
              {
                title: "Status",
                dataIndex: "status",
                width: 120,
                render: (value) => <Tag color={statusTone[value] || "default"}>{value}</Tag>,
              },
              {
                title: "Action",
                key: "action",
                width: 130,
                fixed: "right",
                render: () => (
                  <Button type="link" className="!px-0 !font-medium">
                    Manage
                  </Button>
                ),
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
