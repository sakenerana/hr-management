import { App, Button, Tag } from "antd";
import { ClockCircleOutlined, LoginOutlined, LogoutOutlined } from "@ant-design/icons";
import { useEffect, useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

export default function OnlineInOutPage() {
  const { message } = App.useApp();
  const employees = useHrStore((state) => state.employees ?? []);
  const attendance = useHrStore((state) => state.attendance ?? []);
  const profile = useHrStore((state) => state.profile ?? { employeeId: "emp-001" });
  const timeInEmployee = useHrStore((state) => state.timeInEmployee);
  const timeOutEmployee = useHrStore((state) => state.timeOutEmployee);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0] || null,
    [employees, profile.employeeId],
  );

  const employeeAttendance = useMemo(
    () => attendance.filter((item) => item.employeeId === currentEmployee?.id),
    [attendance, currentEmployee?.id],
  );

  const latestRecord = useMemo(() => {
    return [...employeeAttendance].sort((a, b) => {
      const left = `${a.date} ${a.timeOut || a.timeIn || "00:00"}`;
      const right = `${b.date} ${b.timeOut || b.timeIn || "00:00"}`;
      return right.localeCompare(left);
    })[0] || null;
  }, [employeeAttendance]);

  const today = new Date().toISOString().slice(0, 10);
  const todayRecord = useMemo(
    () => employeeAttendance.find((item) => item.date === today) || null,
    [employeeAttendance, today],
  );
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const isCheckedIn = Boolean(todayRecord?.timeIn && !todayRecord?.timeOut);
  const latestCheckIn = useMemo(() => {
    const withTimeIn = employeeAttendance.filter((item) => item.timeIn);
    return [...withTimeIn].sort((a, b) => `${b.date} ${b.timeIn}`.localeCompare(`${a.date} ${a.timeIn}`))[0] || null;
  }, [employeeAttendance]);

  const latestCheckOut = useMemo(() => {
    const withTimeOut = employeeAttendance.filter((item) => item.timeOut);
    return [...withTimeOut].sort((a, b) => `${b.date} ${b.timeOut}`.localeCompare(`${a.date} ${a.timeOut}`))[0] || null;
  }, [employeeAttendance]);

  const formatStamp = (date, time) => {
    if (!date || !time) return "--";
    return `${date} ${time}`;
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="Online In/Out" current="Online In/Out" />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="px-4 py-4 md:px-6 md:py-5">
          <div className="mb-4 flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Attendance</p>
              <h2 className="mb-0 text-2xl font-semibold text-slate-900">Online In/Out</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Tag color={isCheckedIn ? "success" : "default"} className="!m-0 !rounded-sm !px-2 !py-1 !text-[12px] !font-semibold">
                {isCheckedIn ? "Currently In" : "Currently Out"}
              </Tag>
              <span className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700">
                <ClockCircleOutlined />
                {now.toLocaleTimeString()}
              </span>
            </div>
          </div>

          <div className="mb-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-sm border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Last Check In</p>
              <p className="mb-0 text-sm font-medium text-slate-800">{formatStamp(latestCheckIn?.date, latestCheckIn?.timeIn)}</p>
            </div>
            <div className="rounded-sm border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Last Check Out</p>
              <p className="mb-0 text-sm font-medium text-slate-800">{formatStamp(latestCheckOut?.date, latestCheckOut?.timeOut)}</p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Button
              type={isCheckedIn ? "default" : "primary"}
              icon={<LoginOutlined />}
              disabled={isCheckedIn}
              onClick={() => {
                if (!currentEmployee?.id) return;
                timeInEmployee(currentEmployee.id);
                message.success("Checked in successfully");
              }}
              className={`${isCheckedIn ? "!h-12 !rounded-sm" : "!h-12 !rounded-sm !border-0 !bg-emerald-600 hover:!bg-emerald-700"}`}
            >
              Check In
            </Button>

            <Button
              type={isCheckedIn ? "primary" : "default"}
              icon={<LogoutOutlined />}
              disabled={!isCheckedIn}
              onClick={() => {
                if (!currentEmployee?.id) return;
                timeOutEmployee(currentEmployee.id);
                message.success("Checked out successfully");
              }}
              className={`${isCheckedIn ? "!h-12 !rounded-sm !border-0 !bg-orange-500 hover:!bg-orange-600" : "!h-12 !rounded-sm"}`}
            >
              Check Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
