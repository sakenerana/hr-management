import { EyeOutlined } from "@ant-design/icons";
import { Button, Card, Modal, Space, Table } from "antd";
import { useMemo, useState } from "react";
import PageIntro from "../../components/PageIntro";
import { useHrStore } from "../../store/hrStore";
import { currency } from "../../utils/hrUtils";

export default function PayrollPage() {
  const employees = useHrStore((state) => state.employees);
  const payroll = useHrStore((state) => state.payroll);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const employeeMap = useMemo(
    () =>
      employees.reduce((acc, employee) => {
        acc[employee.id] = employee;
        return acc;
      }, {}),
    [employees],
  );

  return (
    <div>
      <PageIntro
        title="Payroll"
        description="Review employee compensation and generate a mock payslip preview."
        action={null}
      />

      <div className="panel-surface p-4 md:p-6">
        <Table
          rowKey="id"
          pagination={{ pageSize: 6 }}
          dataSource={payroll.map((item) => ({ ...item, netPay: item.salary - item.deductions }))}
          columns={[
            {
              title: "Employee",
              dataIndex: "employeeId",
              render: (employeeId) => employeeMap[employeeId]?.name || "Unknown"
            },
            { title: "Salary", dataIndex: "salary", render: currency },
            { title: "Deductions", dataIndex: "deductions", render: currency },
            { title: "Net Pay", dataIndex: "netPay", render: currency },
            {
              title: "Action",
              key: "action",
              render: (_, record) => (
                <Button icon={<EyeOutlined />} onClick={() => setSelectedRecord(record)}>
                  Generate Payslip
                </Button>
              )
            }
          ]} />
      </div>

      <Modal
        open={Boolean(selectedRecord)}
        footer={null}
        onCancel={() => setSelectedRecord(null)}
        title="Payslip Preview"
      >
        {selectedRecord && (
          <Card bordered={false} className="rounded-2xl bg-slate-50 dark:bg-slate-900/80">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.25em] text-slate-500">BrightPath Inc.</p>
                <h3 className="mb-1 text-xl font-semibold">{employeeMap[selectedRecord.employeeId]?.name}</h3>
                <p className="mb-0 text-sm text-slate-500">{employeeMap[selectedRecord.employeeId]?.position}</p>
              </div>
              <div className="rounded-2xl bg-brand-600 px-3 py-2 text-sm font-medium text-white">March 2026</div>
            </div>
            <Space direction="vertical" className="w-full">
              <div className="flex items-center justify-between">
                <span>Base Salary</span>
                <strong>{currency(selectedRecord.salary)}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Deductions</span>
                <strong>{currency(selectedRecord.deductions)}</strong>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-700">
                <span className="font-medium">Net Pay</span>
                <strong className="text-lg text-brand-600">{currency(selectedRecord.netPay)}</strong>
              </div>
            </Space>
          </Card>
        )}
      </Modal>
    </div>
  );
}
