import { App, Button, DatePicker, Form, Input, Select } from "antd";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

export default function OvertimeApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const employees = useHrStore((state) => state.employees);
  const profile = useHrStore((state) => state.profile);
  const addOvertimeRequest = useHrStore((state) => state.addOvertimeRequest);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Overtime Application" current="New" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Overtime Application</h2>
        </div>

        <div className="border-b border-slate-200 px-4 py-4">
          <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

          <Form
            form={form}
            layout="vertical"
            initialValues={{ breakMinutes: 0 }}
            onFinish={(values) => {
              addOvertimeRequest({
                employeeId: currentEmployee?.id,
                type: values.type,
                date: values.dateTime.format("YYYY-MM-DD"),
                hours: 1,
                breakMinutes: Number(values.breakMinutes || 0),
                reason: values.reason,
              });

              message.success("Overtime request submitted");
              navigate("/portal/overtime");
            }}
          >
            <Form.Item name="type" rules={[{ required: true, message: "Please select overtime type" }]}>
              <Select
                placeholder="Select Overtime Type"
                options={[
                  { value: "Regular", label: "Regular" },
                  { value: "Rest Day", label: "Rest Day" },
                  { value: "Holiday", label: "Holiday" },
                ]}
              />
            </Form.Item>

            <Form.Item name="dateTime" rules={[{ required: true, message: "Please select date and time" }]}>
              <DatePicker showTime className="w-full" placeholder="Select Date and Time" />
            </Form.Item>

            <Form.Item name="breakMinutes" rules={[{ required: true, message: "Please enter break time" }]}>
              <Input type="number" min={0} placeholder="Break Time (Minutes)" />
            </Form.Item>

            <Form.Item name="reason" rules={[{ required: true, message: "Please enter your reason" }]}>
              <Input.TextArea rows={4} placeholder="Your reason here..." />
            </Form.Item>

            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <Button
                htmlType="submit"
                className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
              >
                Save
              </Button>
              <Button danger className="!rounded-sm" onClick={() => navigate("/portal/overtime")}>
                Cancel
              </Button>
            </div>
          </Form>
        </div>
      </section>
    </div>
  );
}
