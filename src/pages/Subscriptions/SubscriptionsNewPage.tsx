import { App, Button, Form, Input, Select } from "antd";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function SubscriptionsNewPage() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Subscriptions" current="New" />
      </div>

      <section className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="mb-0 text-[34px] font-normal text-slate-900">Account Subscription</h2>
        </div>

        <div className="px-5 py-5">
          <Form
            form={form}
            layout="vertical"
            onFinish={() => {
              message.success("Subscription account created");
              navigate("/subscriptions");
            }}
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 text-[28px] font-normal text-slate-800">Basic Info</h3>

                <Form.Item name="email" rules={[{ required: true, message: "Email is required" }]}>
                  <Input placeholder="Email" />
                </Form.Item>
                <Form.Item name="confirmEmail" rules={[{ required: true, message: "Confirm email is required" }]}>
                  <Input placeholder="Confirm Email" />
                </Form.Item>
                <Form.Item name="firstName" rules={[{ required: true, message: "First name is required" }]}>
                  <Input placeholder="First Name" />
                </Form.Item>
                <Form.Item name="lastName" rules={[{ required: true, message: "Last name is required" }]}>
                  <Input placeholder="Last Name" />
                </Form.Item>
                <Form.Item name="company" rules={[{ required: true, message: "Company is required" }]}>
                  <Input placeholder="Company" />
                </Form.Item>
                <Form.Item name="phoneNumber" rules={[{ required: true, message: "Phone number is required" }]}>
                  <Input placeholder="Phone Number" />
                </Form.Item>
                <Form.Item name="streetAddress" rules={[{ required: true, message: "Street address is required" }]}>
                  <Input placeholder="Street Address" />
                </Form.Item>
                <Form.Item name="cityAddress" rules={[{ required: true, message: "City address is required" }]}>
                  <Input placeholder="City Address" />
                </Form.Item>
                <Form.Item name="zipCode" rules={[{ required: true, message: "Zip code is required" }]}>
                  <Input placeholder="Zip Code" />
                </Form.Item>
                <Form.Item name="country" initialValue="Philippines" rules={[{ required: true }]}>
                  <Select options={[{ value: "Philippines", label: "Philippines" }, { value: "Singapore", label: "Singapore" }, { value: "Malaysia", label: "Malaysia" }]} />
                </Form.Item>
              </div>

              <div>
                <h3 className="mb-3 text-[28px] font-normal text-slate-800">Package Subscription</h3>

                <Form.Item name="package" initialValue="Basic Package" rules={[{ required: true }]}>
                  <Select
                    options={[
                      { value: "Basic Package", label: "Basic Package" },
                      { value: "Business Package", label: "Business Package" },
                      { value: "Enterprise Package", label: "Enterprise Package" },
                    ]}
                  />
                </Form.Item>
                <Form.Item name="username" rules={[{ required: true, message: "Username is required" }]}>
                  <Input placeholder="Username" />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true, message: "Password is required" }]}>
                  <Input.Password placeholder="Create a Password" />
                </Form.Item>

                <p className="mb-6 mt-8 text-[22px] font-semibold text-slate-800">
                  By clicking "sign up" you agreed to the Terms of Service, Cancellation Policy and Privacy Policy.
                </p>

                <Button
                  htmlType="submit"
                  className="!rounded-sm !border-0 !bg-sky-600 !px-8 !text-white hover:!bg-sky-700 hover:!text-white"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </Form>
        </div>
      </section>
    </div>
  );
}
