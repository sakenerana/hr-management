import {
  ApartmentOutlined,
  ClockCircleOutlined,
  MailOutlined,
  NumberOutlined,
  PhoneOutlined,
  SettingFilled,
  SearchOutlined,
  SolutionOutlined,
  UserOutlined,
  FileTextOutlined,
  LockOutlined,
  PushpinOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Input, Table } from "antd";
import { useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const logRows = [
  {
    key: "893648",
    id: "893648",
    description: "BASUBAS, QUEENNIE approved the Vacation Leave with Pay of IGPUARA, FELICIANO B. with Leave #22511",
    userId: "31",
    device: "",
    ip: "",
    date: "2026-04-28 13:35:33",
  },
  {
    key: "893647",
    id: "893647",
    description: "BASUBAS, QUEENNIE updated the column supervisor_approved_at of leave_transaction table",
    userId: "31",
    device: "",
    ip: "",
    date: "2026-04-28 13:35:33",
  },
  {
    key: "893646",
    id: "893646",
    description: "BASUBAS, QUEENNIE updated the column supervisor_status of leave_transaction table",
    userId: "31",
    device: "",
    ip: "",
    date: "2026-04-28 13:35:33",
  },
];

const accessRows = [
  {
    key: "access-1",
    username: "goldengarfield_admin",
    name: "Paran, Rheamae",
  },
];

const reportRows = [
  { key: "report-1", reportType: "Net Pay Report" },
  { key: "report-2", reportType: "Remittance Report" },
];

const tabItems = [
  { key: "logs", icon: <ClockCircleOutlined />, label: "Logs" },
  { key: "account", icon: <UserOutlined />, label: "Account Settings" },
  { key: "access", icon: <LockOutlined />, label: "Access Settings" },
  { key: "report", icon: <ClockCircleOutlined />, label: "Report Settings" },
  { key: "system", icon: <FileTextOutlined />, label: "System Settings" },
  { key: "notifications", icon: <FileTextOutlined />, label: "Notifications" },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("logs");
  const [accessSearch, setAccessSearch] = useState("");
  const [notificationTypes, setNotificationTypes] = useState<string[]>([]);
  const inputClass = "!rounded-none !border-slate-300 !py-2";

  const filteredAccessRows = accessRows.filter((item) =>
    [item.username, item.name].join(" ").toLowerCase().includes(accessSearch.trim().toLowerCase()),
  );
  const notificationRows = [
    "Leave",
    "Travel Order",
    "Overtime",
    "Undertime",
    "Change Shift",
    "Change Dayoff",
    "Complaint",
  ];

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Settings" />
      </div>

      <section className="classic-module-shell rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="px-4 py-3">
          <div className="flex flex-wrap gap-0 overflow-hidden rounded-sm border border-slate-200">
            {tabItems.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`leave-status-tab !gap-2 !px-3 !py-2 !text-[13px] ${activeTab === tab.key ? "leave-status-tab-active" : ""}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 pb-4">
          {activeTab === "account" ? (
            <div className="rounded-md border border-slate-200 bg-slate-50/60 p-4">
              <div className="mb-4">
                <p className="mb-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Account</p>
                <h3 className="mb-0 text-lg font-semibold text-slate-800">Profile Settings</h3>
              </div>

              <div className="mb-4 rounded-md border border-dashed border-slate-300 bg-white p-3">
                <p className="mb-2 text-sm font-medium text-slate-700">Company Logo</p>
                <div className="flex min-h-[56px] items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-500">
                  No logo uploaded
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                  <Input placeholder="Email" suffix={<MailOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">First Name</label>
                  <Input placeholder="First Name" suffix={<UserOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Last Name</label>
                  <Input placeholder="Last Name" suffix={<UserOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Company</label>
                  <Input placeholder="Company" suffix={<ApartmentOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Phone Number</label>
                  <Input placeholder="Phone Number" suffix={<PhoneOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Street Address</label>
                  <Input placeholder="Street Address" suffix={<PushpinOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">City Address</label>
                  <Input placeholder="City Address" suffix={<SolutionOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Zip Code</label>
                  <Input placeholder="Zip Code" suffix={<NumberOutlined />} className="!rounded-md !border-slate-300 !py-2" />
                </div>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <Button className="!rounded-md !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                  Update
                </Button>
              </div>
            </div>
          ) : activeTab === "access" ? (
            <div className="space-y-3">
              <div className="flex justify-end">
                <Input
                  value={accessSearch}
                  onChange={(event) => setAccessSearch(event.target.value)}
                  placeholder="Search User to Add"
                  suffix={<SearchOutlined />}
                  className="!w-[345px] !rounded-none !border-slate-300 !py-2"
                />
              </div>

              <Table
                rowKey="key"
                size="small"
                dataSource={filteredAccessRows}
                pagination={false}
                scroll={{ x: 700 }}
                columns={[
                  { title: "Username", dataIndex: "username", width: 360 },
                  { title: "Name", dataIndex: "name", width: 280 },
                ]}
              />
            </div>
          ) : activeTab === "report" ? (
            <Table
              rowKey="key"
              size="small"
              dataSource={reportRows}
              pagination={false}
              scroll={{ x: 900 }}
              columns={[
                { title: "Report Type", dataIndex: "reportType", width: 420 },
                {
                  title: "Format",
                  dataIndex: "format",
                  width: 200,
                  render: () => (
                    <Button
                      className="!h-7 !w-7 !rounded-sm !border-0 !bg-emerald-600 !p-0 !text-white hover:!bg-emerald-700 hover:!text-white"
                      icon={<SettingFilled />}
                    />
                  ),
                },
                { title: "Action", dataIndex: "action", width: 190 },
              ]}
            />
          ) : activeTab === "system" ? (
            <div className="rounded-md border border-slate-200 bg-slate-50/60 p-4">
              <div className="mb-4">
                <p className="mb-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Company Settings</p>
                <h3 className="mb-0 text-lg font-semibold text-slate-800">System Information</h3>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">Report Header</label>
                  <Input defaultValue="Golden Garfields Development Corporation" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">Report Address</label>
                  <Input defaultValue="Balao,Barili,Cebu" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Report Contact Number</label>
                  <Input placeholder="Report Contact Number" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Company Type</label>
                  <Input placeholder="Company Type" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">HR Supervisor</label>
                  <Input placeholder="HR Supervisor" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">General Manager</label>
                  <Input placeholder="General Manager" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Whole Day Duty (Hrs)</label>
                  <Input defaultValue="8" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Total No. of Days per Month</label>
                  <Input defaultValue="26" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">AM Duty (Hrs)</label>
                  <Input defaultValue="4" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">PM Duty (Hrs)</label>
                  <Input defaultValue="4" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Website</label>
                  <Input placeholder="Website" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Tax Identification No.</label>
                  <Input placeholder="Tax Identification No." className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Philhealth ID No.</label>
                  <Input placeholder="Philhealth ID No." className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Pag-ibig ID No.</label>
                  <Input placeholder="Pag-ibig ID No." className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">SSS ID No.</label>
                  <Input placeholder="SSS ID No." className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Unit/Room No., Floor</label>
                  <Input placeholder="Unit/Room No., Floor" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Building Name</label>
                  <Input placeholder="Building Name" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">Lot No., Block No., Phase No., House No.</label>
                  <Input placeholder="Lot No., Block No., Phase No., House No." className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Street Name</label>
                  <Input placeholder="Street Name" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Subdivision</label>
                  <Input placeholder="Subdivision" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Barangay</label>
                  <Input defaultValue="Balao" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Municipality/City</label>
                  <Input defaultValue="Barili" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Province/State/Country</label>
                  <Input defaultValue="Cebu, Philippines" className="!rounded-md !border-slate-300 !py-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Zip Code</label>
                  <Input defaultValue="6036" className="!rounded-md !border-slate-300 !py-2" />
                </div>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <Button className="!rounded-md !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                  Update
                </Button>
              </div>
            </div>
          ) : activeTab === "notifications" ? (
            <div className="rounded-md border border-slate-200 bg-slate-50/60 p-4">
              <div className="mb-4">
                <p className="mb-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Notifications</p>
                <h3 className="mb-1 text-lg font-semibold text-slate-800">Application Alerts</h3>
                <p className="mb-0 text-sm text-slate-600">Choose which application types you want to receive notifications for.</p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {notificationRows.map((label) => {
                  const checked = notificationTypes.includes(label);
                  return (
                    <label
                      key={label}
                      className={[
                        "flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 transition",
                        checked
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
                      ].join(" ")}
                    >
                      <Checkbox
                        checked={checked}
                        onChange={(event) => {
                          setNotificationTypes((current) =>
                            event.target.checked ? [...current, label] : current.filter((item) => item !== label),
                          );
                        }}
                      />
                      <span className="text-sm font-medium">{label}</span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <Button className="!rounded-md !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                  SAVE
                </Button>
              </div>
            </div>
          ) : (
            <Table
              rowKey="key"
              size="small"
              dataSource={logRows}
              pagination={{ pageSize: 12, position: ["bottomRight"] }}
              scroll={{ x: 1200 }}
              columns={[
                { title: "ID", dataIndex: "id", width: 90 },
                { title: "Description", dataIndex: "description", width: 780 },
                { title: "User ID", dataIndex: "userId", width: 90 },
                { title: "Device", dataIndex: "device", width: 90 },
                { title: "Ip Address", dataIndex: "ip", width: 130 },
                { title: "Date", dataIndex: "date", width: 170 },
              ]}
            />
          )}
        </div>
      </section>
    </div>
  );
}
