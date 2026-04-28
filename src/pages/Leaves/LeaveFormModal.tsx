import { DatePicker, Form, Input, Modal, Select } from "antd";

export default function LeaveFormModal({ open, onCancel, onSubmit, employees }) {
  const [form] = Form.useForm();

  return (
    <Modal
      open={open}
      title="Apply Leave"
      okText="Submit Request"
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={() => form.submit()}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ type: "Vacation" }}
        onFinish={(values) => {
          onSubmit({
            employeeId: values.employeeId,
            type: values.type,
            startDate: values.dates[0].format("YYYY-MM-DD"),
            endDate: values.dates[1].format("YYYY-MM-DD"),
            reason: values.reason
          });
          form.resetFields();
        }}
      >
        <Form.Item name="employeeId" label="Employee" rules={[{ required: true }]}>
          <Select options={employees.map((employee) => ({ value: employee.id, label: employee.name }))} />
        </Form.Item>
        <Form.Item name="type" label="Leave Type" rules={[{ required: true }]}>
          <Select
            options={["Vacation", "Sick Leave", "Personal Leave", "Emergency"].map((item) => ({
              value: item,
              label: item
            }))}
          />
        </Form.Item>
        <Form.Item name="dates" label="Dates" rules={[{ required: true }]}>
          <DatePicker.RangePicker className="w-full" />
        </Form.Item>
        <Form.Item name="reason" label="Reason" rules={[{ required: true }]}>
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
