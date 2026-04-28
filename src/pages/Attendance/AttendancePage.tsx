import { App, Button, Select, Table } from "antd";
import { useMemo, useState } from "react";
import PageIntro from "../../components/PageIntro";
import StatusTag from "../../components/StatusTag";
import { useHrStore } from "../../store/hrStore";
import { formatDate, getAttendanceStatus } from "../../utils/hrUtils";

export default function AttendancePage() {
  const { notification } = App.useApp();
  const employees = useHrStore((state: any) => state.employees as any[]);
  const attendance = useHrStore((state: any) => state.attendance as any[]);
  const timeInEmployee = useHrStore((state) => state.timeInEmployee);
  const [employeeFilter, setEmployeeFilter] = useState("All");

  const employeeMap = useMemo<Record<string, any>>(
    () =>
      employees.reduce((acc, employee) => {
        acc[employee.id] = employee;
        return acc;
      }, {} as Record<string, any>),
    [employees],
  );

  const filteredAttendance = useMemo(
    () => attendance.filter((item) => employeeFilter === "All" || item.employeeId === employeeFilter),
    [attendance, employeeFilter],
  );

  return (
    <div>
      <PageIntro
        title="Attendance"
        description="Monitor attendance logs and simulate daily time-in actions for employees."
        action={
          <Select
            value={employeeFilter}
            onChange={setEmployeeFilter}
            className="min-w-[240px]"
            options={[
              { value: "All", label: "All Employees" },
              ...employees.map((employee) => ({ value: employee.id, label: employee.name }))
            ]}
          />
        }
      />

      <div className="panel-surface p-4 md:p-6">
        <Table
          rowKey="id"
          pagination={{ pageSize: 6 }}
          dataSource={filteredAttendance}
          columns={[
            {
              title: "Employee Name",
              dataIndex: "employeeId",
              render: (employeeId) => employeeMap[employeeId]?.name || "Unknown"
            },
            {
              title: "Date",
              dataIndex: "date",
              render: (date) => formatDate(date)
            },
            { title: "Time In", dataIndex: "timeIn", render: (value) => value || "-" },
            { title: "Time Out", dataIndex: "timeOut", render: (value) => value || "-" },
            {
              title: "Status",
              dataIndex: "timeIn",
              render: (timeIn) => <StatusTag value={getAttendanceStatus(timeIn)} />
            },
            {
              title: "Action",
              key: "action",
              render: (_, record) => (
                <Button
                  type="primary"
                  ghost
                  onClick={() => {
                    timeInEmployee(record.employeeId);
                    notification.success({
                      message: "Time in recorded",
                      description: `${employeeMap[record.employeeId]?.name} was marked in for today.`
                    });
                  }}
                >
                  Time In
                </Button>
              )
            }
          ]} />
      </div>
    </div>
  );
}
