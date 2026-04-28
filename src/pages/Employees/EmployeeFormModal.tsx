import { Form, Input, Modal, Select } from "antd";
import { departments, positions } from "../../data/mockData";

export default function EmployeeFormModal({ open, onCancel, onSubmit, initialValues }) {
  const [form] = Form.useForm();

  return (
    <Modal
      open={open}
      title={initialValues ? "Edit Employee" : "Add Employee"}
      okText={initialValues ? "Save Changes" : "Add Employee"}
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
        initialValues={initialValues || { status: "Active", department: departments[0], position: positions[0] }}
        onFinish={(values) => {
          onSubmit(values);
          form.resetFields();
        }}
      >
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Form.Item name="department" label="Department" rules={[{ required: true }]}>
            <Select options={departments.map((item) => ({ value: item, label: item }))} />
          </Form.Item>
          <Form.Item name="position" label="Position" rules={[{ required: true }]}>
            <Select options={positions.map((item) => ({ value: item, label: item }))} />
          </Form.Item>
        </div>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select options={["Active", "On Leave", "Inactive"].map((item) => ({ value: item, label: item }))} />
        </Form.Item>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="joinedAt" label="Joining Date">
            <Input type="date" />
          </Form.Item>
        </div>
        <Form.Item name="address" label="Address">
          <Input.TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
