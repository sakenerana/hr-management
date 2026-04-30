import { App, Button, DatePicker, Form, Input, Select } from "antd";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

export default function UndertimeApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const employees = useHrStore((state) => state.employees);
  const profile = useHrStore((state) => state.profile);
  const addUndertimeRequest = useHrStore((state) => state.addUndertimeRequest);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Undertime Application" current="New" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Undertime Application</h2>
        </div>

        <div className="border-b border-slate-200 px-4 py-4">
          <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

          <Form
            form={form}
            layout="vertical"
            initialValues={{ reasonType: "Personal", hours: 1 }}
            onFinish={(values) => {
              addUndertimeRequest({
                employeeId: currentEmployee?.id,
                date: values.dateTime.format("YYYY-MM-DD"),
                hours: Number(values.hours || 1),
                reasonType: values.reasonType,
                reason: values.reason,
              });

              message.success("Undertime request submitted");
              navigate("/portal/undertime");
            }}
          >
            <Form.Item name="reasonType" rules={[{ required: true, message: "Please select reason category" }]}>
              <Select
                placeholder="Select Reason Category"
                options={[
                  { value: "Personal", label: "Personal" },
                  { value: "Medical", label: "Medical" },
                  { value: "Official Errand", label: "Official Errand" },
                  { value: "Emergency", label: "Emergency" },
                ]}
              />
            </Form.Item>

            <Form.Item name="dateTime" rules={[{ required: true, message: "Please select date and time" }]}>
              <DatePicker showTime className="w-full" placeholder="Select Date and Time" />
            </Form.Item>

            <Form.Item name="hours" rules={[{ required: true, message: "Please enter no. of hours" }]}>
              <Input type="number" min={0.5} step={0.5} placeholder="No. of Hours" />
            </Form.Item>

            <Form.Item name="reason" rules={[{ required: true, message: "Please enter your reason" }]}>
              <Input.TextArea rows={4} placeholder="Tell us why you need undertime..." />
            </Form.Item>

            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <Button
                htmlType="submit"
                className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
              >
                Save
              </Button>
              <Button danger className="!rounded-sm" onClick={() => navigate("/portal/undertime")}>
                Cancel
              </Button>
            </div>
          </Form>
        </div>
      </section>
    </div>
  );
}
