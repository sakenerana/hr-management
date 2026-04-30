import { App, Button, DatePicker, Form, Input, Select } from "antd";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function ComplaintApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Complaint Application" current="New" />
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-emerald-500 px-4 py-3">
          <h2 className="mb-0 text-[18px] font-normal text-slate-900">Complaint Application</h2>
        </div>

        <div className="border-b border-slate-200 px-4 py-4">
          <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

          <Form
            form={form}
            layout="vertical"
            onFinish={() => {
              message.success("Complaint submitted");
              navigate("/portal/complaint");
            }}
          >
            <Form.Item name="complaintType" rules={[{ required: true, message: "Please select complaint type" }]}>
              <Select
                placeholder="Select Complaint Type"
                options={[
                  { value: "Workplace Conduct", label: "Workplace Conduct" },
                  { value: "Harassment", label: "Harassment" },
                  { value: "Policy Violation", label: "Policy Violation" },
                  { value: "Work Environment", label: "Work Environment" },
                ]}
              />
            </Form.Item>

            <Form.Item name="incidentDate" rules={[{ required: true, message: "Please select incident date" }]}>
              <DatePicker className="w-full" placeholder="Incident Date" />
            </Form.Item>

            <Form.Item name="location" rules={[{ required: true, message: "Please enter location" }]}>
              <Input placeholder="Location of incident" />
            </Form.Item>

            <Form.Item name="involvedPerson" rules={[{ required: true, message: "Please enter involved person(s)" }]}>
              <Input placeholder="Person(s) involved" />
            </Form.Item>

            <Form.Item name="details" rules={[{ required: true, message: "Please provide complaint details" }]}>
              <Input.TextArea rows={5} placeholder="Describe what happened..." />
            </Form.Item>

            <Form.Item name="resolutionRequest">
              <Input.TextArea rows={3} placeholder="Requested resolution (optional)" />
            </Form.Item>

            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <Button
                htmlType="submit"
                className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
              >
                Save
              </Button>
              <Button danger className="!rounded-sm" onClick={() => navigate("/portal/complaint")}>
                Cancel
              </Button>
            </div>
          </Form>
        </div>
      </section>
    </div>
  );
}
