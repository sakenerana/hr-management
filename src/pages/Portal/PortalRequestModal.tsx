import { DatePicker, Form, Input, InputNumber, Modal } from "antd";

export default function PortalRequestModal({ open, onCancel, onSubmit, requestType }) {
  const [form] = Form.useForm();

  const isTravel = requestType === "travel-order";
  const titleMap = {
    overtime: "Create Overtime Request",
    undertime: "Create Undertime Request",
    "travel-order": "Create Travel Order",
  };

  return (
    <Modal
      open={open}
      title={titleMap[requestType] || "Create Request"}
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
        onFinish={(values) => {
          if (isTravel) {
            onSubmit({
              destination: values.destination,
              startDate: values.dates[0].format("YYYY-MM-DD"),
              endDate: values.dates[1].format("YYYY-MM-DD"),
              purpose: values.purpose,
            });
          } else {
            onSubmit({
              date: values.date.format("YYYY-MM-DD"),
              hours: values.hours,
              reason: values.reason,
            });
          }
          form.resetFields();
        }}
      >
        {isTravel ? (
          <>
            <Form.Item name="destination" label="Destination" rules={[{ required: true }]}>
              <Input placeholder="City, branch, or venue" />
            </Form.Item>
            <Form.Item name="dates" label="Travel Dates" rules={[{ required: true }]}>
              <DatePicker.RangePicker className="w-full" />
            </Form.Item>
            <Form.Item name="purpose" label="Purpose" rules={[{ required: true }]}>
              <Input.TextArea rows={4} placeholder="Reason for official travel" />
            </Form.Item>
          </>
        ) : (
          <>
            <Form.Item name="date" label="Request Date" rules={[{ required: true }]}>
              <DatePicker className="w-full" />
            </Form.Item>
            <Form.Item name="hours" label="Hours" rules={[{ required: true }]}>
              <InputNumber min={0.5} step={0.5} className="w-full" placeholder="0.0" />
            </Form.Item>
            <Form.Item name="reason" label="Reason" rules={[{ required: true }]}>
              <Input.TextArea rows={4} placeholder="Provide business justification" />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
}
