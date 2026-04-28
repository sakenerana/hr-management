import {
  ApartmentOutlined,
  ClockCircleOutlined,
  MailOutlined,
  NumberOutlined,
  PhoneOutlined,
  SettingFilled,
  SearchOutlined,
  SettingOutlined,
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
        <div className="border-b border-slate-200 px-4 py-3">
          <h1 className="mb-0 flex items-center gap-2 text-[35px] font-normal text-slate-900">
            <SettingOutlined />
            <span>Settings</span>
          </h1>
        </div>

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
            <div className="space-y-3">
              <div className="grid h-[42px] grid-cols-[140px_1fr] rounded-none border border-slate-300">
                <div className="flex items-center border-r border-slate-300 px-3 text-[22px] text-slate-700">Company Logo</div>
                <div />
              </div>

              <Input placeholder="Email" suffix={<MailOutlined />} className={inputClass} />
              <Input placeholder="First Name" suffix={<UserOutlined />} className={inputClass} />
              <Input placeholder="Last Name" suffix={<UserOutlined />} className={inputClass} />
              <Input placeholder="Company" suffix={<ApartmentOutlined />} className={inputClass} />
              <Input placeholder="Phone Number" suffix={<PhoneOutlined />} className={inputClass} />
              <Input placeholder="Street Address" suffix={<PushpinOutlined />} className={inputClass} />
              <Input placeholder="City Address" suffix={<SolutionOutlined />} className={inputClass} />
              <Input placeholder="Zip Code" suffix={<NumberOutlined />} className={inputClass} />

              <Button className="!rounded-sm !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                Update
              </Button>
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
            <div className="space-y-3">
              <label className="block text-[30px] font-semibold text-slate-800">Report Header</label>
              <Input defaultValue="Golden Garfields Development Corporation" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Report Address</label>
              <Input defaultValue="Balao,Barili,Cebu" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Report Contact Number</label>
              <Input placeholder="Report Contact Number" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">HR Supervisor</label>
              <Input placeholder="HR Supervisor" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">General Manager</label>
              <Input placeholder="General Manager" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Whole Day Duty (Hrs)</label>
              <Input defaultValue="8" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">AM Duty (Hrs)</label>
              <Input defaultValue="4" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">PM Duty (Hrs)</label>
              <Input defaultValue="4" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Total No. of Days per Month</label>
              <Input defaultValue="26" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Company Type</label>
              <Input placeholder="Company Type" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Website</label>
              <Input placeholder="Website" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Tax Identification No.</label>
              <Input placeholder="Tax Identification No." className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Philhealth ID No.</label>
              <Input placeholder="Philhealth ID No." className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Pag-ibig ID No.</label>
              <Input placeholder="Pag-ibig ID No." className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">SSS ID No.</label>
              <Input placeholder="SSS ID No." className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Unit/Room No., Floor</label>
              <Input placeholder="Unit/Room No., Floor" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Building Name</label>
              <Input placeholder="Building Name" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Lot No., Block No., Phase No., House No.</label>
              <Input placeholder="Lot No., Block No., Phase No., House No." className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Street Name</label>
              <Input placeholder="Street Name" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Subdivision</label>
              <Input placeholder="Subdivision" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Barangay</label>
              <Input defaultValue="Balao" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Municipality/City</label>
              <Input defaultValue="Barili" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Province/State/Country</label>
              <Input defaultValue="Cebu, Philippines" className={inputClass} />

              <label className="block text-[30px] font-semibold text-slate-800">Zip Code</label>
              <Input defaultValue="6036" className={inputClass} />

              <Button className="!rounded-sm !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                Update
              </Button>
            </div>
          ) : activeTab === "notifications" ? (
            <div className="space-y-4">
              <p className="mb-0 text-[30px] italic text-slate-700">
                Please select application types to recieve its application notifications.
              </p>

              <table className="w-full border-collapse text-[32px]">
                <thead>
                  <tr>
                    <th className="w-[140px] border border-slate-200 p-3 text-left font-medium" />
                    <th className="border border-slate-200 p-3 text-left font-semibold">Application Type</th>
                  </tr>
                </thead>
                <tbody>
                  {notificationRows.map((label) => (
                    <tr key={label}>
                      <td className="border border-slate-200 p-3">
                        <Checkbox
                          checked={notificationTypes.includes(label)}
                          onChange={(event) => {
                            setNotificationTypes((current) =>
                              event.target.checked ? [...current, label] : current.filter((item) => item !== label),
                            );
                          }}
                        />
                      </td>
                      <td className="border border-slate-200 p-3">{label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <Button className="!rounded-sm !border-0 !bg-emerald-600 !px-5 !text-white hover:!bg-emerald-700 hover:!text-white">
                SAVE
              </Button>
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
