import { App, Button, Space, Table } from "antd";
import { useMemo, useState } from "react";
import PageIntro from "../../components/PageIntro";
import StatusTag from "../../components/StatusTag";
import { useHrStore } from "../../store/hrStore";
import { formatDate } from "../../utils/hrUtils";
import LeaveFormModal from "./LeaveFormModal";

export default function LeavesPage() {
  const { message } = App.useApp();
  const employees = useHrStore((state: any) => state.employees as any[]);
  const leaves = useHrStore((state: any) => state.leaves as any[]);
  const applyLeave = useHrStore((state) => state.applyLeave);
  const updateLeaveStatus = useHrStore((state) => state.updateLeaveStatus);
  const [open, setOpen] = useState(false);

  const employeeMap = useMemo<Record<string, any>>(
    () =>
      employees.reduce((acc, employee) => {
        acc[employee.id] = employee;
        return acc;
      }, {} as Record<string, any>),
    [employees],
  );

  return (
    <div>
      <PageIntro
        title="Leave Management"
        description="Review leave requests, approve or reject them, and track scheduling impact."
        action={
          <Button type="primary" onClick={() => setOpen(true)}>
            Apply Leave
          </Button>
        }
      />

      <div className="panel-surface p-4 md:p-6">
        <Table
          rowKey="id"
          pagination={{ pageSize: 6 }}
          dataSource={leaves}
          columns={[
            {
              title: "Employee",
              dataIndex: "employeeId",
              render: (employeeId) => employeeMap[employeeId]?.name || "Unknown"
            },
            { title: "Leave Type", dataIndex: "type" },
            {
              title: "Dates",
              render: (_, record) => `${formatDate(record.startDate)} - ${formatDate(record.endDate)}`
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (status) => <StatusTag value={status} />
            },
            { title: "Reason", dataIndex: "reason" },
            {
              title: "Actions",
              key: "actions",
              render: (_, record) => (
                <Space>
                  <Button
                    type="primary"
                    disabled={record.status === "Approved"}
                    onClick={() => {
                      updateLeaveStatus(record.id, "Approved");
                      message.success("Leave approved");
                    }}
                  >
                    Approve
                  </Button>
                  <Button
                    danger
                    disabled={record.status === "Rejected"}
                    onClick={() => {
                      updateLeaveStatus(record.id, "Rejected");
                      message.info("Leave rejected");
                    }}
                  >
                    Reject
                  </Button>
                </Space>
              )
            }
          ]} />
      </div>

      <LeaveFormModal
        open={open}
        employees={employees}
        onCancel={() => setOpen(false)}
        onSubmit={(values) => {
          applyLeave(values);
          message.success("Leave request submitted");
          setOpen(false);
        }} />
      </div>
  );
}
