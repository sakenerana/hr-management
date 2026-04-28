import { Button, Form, Input, Typography } from "antd";
import { LockOutlined, SafetyOutlined, UserOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

type SignupFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  activationCode: string;
};

export default function SignupPage() {
  const navigate = useNavigate();
  const [form] = Form.useForm<SignupFormValues>();

  const onFinish = (_values: SignupFormValues) => {
    navigate("/login");
  };

  return (
    <main className="login-page signup-page">
      <div className="login-backdrop" aria-hidden />

      <section className="login-showcase">
        <p className="login-kicker">Employee onboarding</p>
        <h1>Create your HR account in minutes</h1>
        <p className="login-description">
          Use your employee activation code to join payroll, attendance, and self-service modules in one secure portal.
        </p>
      </section>

      <section className="login-panel">
        <div className="login-card signup-card">
          <Typography.Title className="login-title" level={2}>
            Sign up
          </Typography.Title>
          <Typography.Paragraph className="login-subtitle">
            Set up your access credentials
          </Typography.Paragraph>

          <Form<SignupFormValues>
            form={form}
            name="signup-form"
            layout="vertical"
            onFinish={onFinish}
            requiredMark={false}
            size="large"
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[{ required: true, message: "Please enter your username." }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Choose a username" autoComplete="username" />
            </Form.Item>

            <Form.Item
              label="Create password"
              name="password"
              rules={[
                { required: true, message: "Please create your password." },
                { min: 8, message: "Use at least 8 characters." },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Create a secure password"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item
              label="Confirm password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Please confirm your password." },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match."));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item
              label="Activation code"
              name="activationCode"
              rules={[{ required: true, message: "Please enter your activation code." }]}
            >
              <Input prefix={<SafetyOutlined />} placeholder="Enter your employee activation code" />
            </Form.Item>

            <Form.Item className="login-submit-wrap">
              <Button type="primary" htmlType="submit" block>
                Create Account
              </Button>
            </Form.Item>
          </Form>

          <p className="login-footer">
            Already registered? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
