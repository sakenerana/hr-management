import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  LeftOutlined,
  MailOutlined,
  RightOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Calendar, Collapse, Tag } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useHrStore } from "../../store/hrStore";
import { formatDate } from "../../utils/hrUtils";

const profileTabs = [
  { key: "timeline", icon: <CalendarOutlined />, label: "Overview" },
  { key: "payslips", icon: <WalletOutlined />, label: "Compensation" },
  { key: "memo", icon: <MailOutlined />, label: "Communications" },
  { key: "evaluation", icon: <FileTextOutlined />, label: "Performance" },
];

export default function ProfilePage() {
  const profile = useHrStore((state) => state.profile);
  const employees = useHrStore((state) => state.employees);
  const attendance = useHrStore((state) => state.attendance);
  const leaves = useHrStore((state) => state.leaves);
  const [calendarValue, setCalendarValue] = useState(dayjs());
  const [activeTab, setActiveTab] = useState("timeline");

  const employee = useMemo(
    () => employees.find((item) => item.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  const employeeAttendance = useMemo(
    () => attendance.filter((item) => item.employeeId === employee?.id),
    [attendance, employee?.id],
  );

  const employeeLeaves = useMemo(
    () => leaves.filter((item) => item.employeeId === employee?.id),
    [leaves, employee?.id],
  );

  const attendanceDates = useMemo(
    () => new Set(employeeAttendance.map((item) => item.date)),
    [employeeAttendance],
  );

  const leaveDates = useMemo(() => {
    const dates = new Set();

    employeeLeaves.forEach((leave) => {
      let cursor = dayjs(leave.startDate);
      const end = dayjs(leave.endDate);

      while (cursor.isBefore(end) || cursor.isSame(end, "day")) {
        dates.add(cursor.format("YYYY-MM-DD"));
        cursor = cursor.add(1, "day");
      }
    });

    return dates;
  }, [employeeLeaves]);

  const statCards = [
    {
      label: "Attendance Records",
      value: employeeAttendance.length,
      note: "Logged workdays",
      icon: <CheckCircleOutlined />,
    },
    {
      label: "Leave Requests",
      value: employeeLeaves.length,
      note: "Submitted cases",
      icon: <ClockCircleOutlined />,
    },
    {
      label: "Current Status",
      value: employee?.status || "Active",
      note: "Employment state",
      icon: <FileTextOutlined />,
    },
  ];

  const infoItems = [
    {
      key: "personal",
      label: "Personal Information",
      children: (
        <div className="grid gap-3">
          <InfoField label="Email" value={employee?.email} span />
          <InfoField label="Phone" value={employee?.phone} span />
          <InfoField label="Address" value={employee?.address || "No address on file"} span />
          <InfoField label="Emergency Contact" value={profile.emergencyContact} span />
      </div>
      ),
    },
    {
      key: "employment",
      label: "Employment Information",
      children: (
        <div className="grid gap-3">
          <InfoField label="Department" value={employee?.department} span />
          <InfoField label="Position" value={employee?.position} span />
          <InfoField label="Start Date" value={employee?.joinedAt ? formatDate(employee.joinedAt) : "-"} span />
          <InfoField label="Employment Status" value={employee?.status} span />
      </div>
      ),
    },
    {
      key: "government",
      label: "Compliance Records",
      children: (
        <div className="grid gap-3">
          <InfoField label="Tax ID" value="921-448-761" span />
          <InfoField label="Social Security" value="34-5567812-9" span />
          <InfoField label="Health ID" value="12-845783412-7" span />
          <InfoField label="Payroll Account" value="Primary account on file" span />
      </div>
      ),
    },
  ];

  return (
    <div className="profile-page px-0.5 py-0.5">

      <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-4">
          <section className="profile-summary-card">
            <div className="flex items-start gap-4">
              <Avatar size={64} className="!bg-blue-700 !text-xl !font-semibold">
                {employee?.avatar}
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="mb-0 text-lg font-semibold text-slate-950">{employee?.name}</h2>
                  <Tag color="blue" className="!m-0">{employee?.status}</Tag>
                </div>
                <p className="mb-1 text-sm text-slate-600">{employee?.position}</p>
                <p className="mb-0 text-sm text-slate-500">{employee?.department}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-2.5">
              <MetaRow label="Employee ID" value={employee?.id} />
              <MetaRow label="Email" value={employee?.email} />
              <MetaRow label="Start Date" value={employee?.joinedAt ? formatDate(employee.joinedAt) : "-"} />
      </div>
          </section>

          <section className="profile-info-card">
            <div className="section-heading">Employee Details</div>
            <Collapse defaultActiveKey={["personal"]} ghost expandIconPosition="end" items={infoItems} className="profile-collapse" />
          </section>
        </div>

        <div className="space-y-4">
          <section className="profile-panel-card">
            <div className="mb-3 flex flex-wrap items-center gap-0 rounded-sm border border-slate-200 bg-slate-50 p-1">
              {profileTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`profile-tab ${activeTab === tab.key ? "profile-tab-active" : ""}`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {statCards.map((card) => (
                <div key={card.label} className="profile-kpi-card">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="profile-kpi-icon">{card.icon}</span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">{card.label}</span>
                  </div>
                  <p className="mb-0 text-[18px] font-semibold leading-none text-slate-950">{card.value}</p>
                  <p className="mb-0 text-xs text-slate-500">{card.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="profile-panel-card">
            <div className="mb-4 flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Monthly Activity</p>
                <h3 className="mb-0 text-xl font-semibold text-slate-950">{calendarValue.format("MMMM YYYY")}</h3>
              </div>
              <div className="flex items-center gap-2">
                <Button icon={<LeftOutlined />} onClick={() => setCalendarValue((value) => value.subtract(1, "month"))} />
                <Button onClick={() => setCalendarValue(dayjs())}>Current Month</Button>
                <Button icon={<RightOutlined />} onClick={() => setCalendarValue((value) => value.add(1, "month"))} />
      </div>
            </div>

            <Calendar
              value={calendarValue}
              onPanelChange={(value) => setCalendarValue(value)}
              onSelect={(value) => setCalendarValue(value)}
              headerRender={() => null}
              fullscreen
              fullCellRender={(value) => {
                const key = value.format("YYYY-MM-DD");
                const isCurrentMonth = value.month() === calendarValue.month();
                const isToday = value.isSame(dayjs(), "day");
                const hasAttendance = attendanceDates.has(key);
                const isLeave = leaveDates.has(key);

                return (
                  <div className={`profile-calendar-cell ${isCurrentMonth ? "current" : "muted"} ${isToday ? "today" : ""}`}>
                    <div className="flex items-start justify-between gap-2">
                      <span className="profile-calendar-number">{value.date()}</span>
                      {isToday ? <span className="profile-calendar-pill">Today</span> : null}
                    </div>
                    <div className="mt-auto flex flex-col items-start gap-2">
                      {hasAttendance ? <span className="profile-calendar-event event-attendance">Attendance logged</span> : null}
                      {isLeave ? <span className="profile-calendar-event event-leave">Leave scheduled</span> : null}
                    </div>
                  </div>
                );
              }}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value, span = false }) {
  return (
    <div className={span ? "md:col-span-2 min-w-0" : "min-w-0"}>
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mb-0 break-words rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">{value}</p>
    </div>
  );
}

function MetaRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-900">{value}</span>
    </div>
  );
}





