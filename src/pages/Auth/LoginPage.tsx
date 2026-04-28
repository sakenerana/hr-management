import { Button, Checkbox, Form, Input, Typography } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

type LoginFormValues = {
  username: string;
  password: string;
  remember?: boolean;
};

export default function LoginPage() {
  const navigate = useNavigate();

  const onFinish = (_values: LoginFormValues) => {
    navigate("/dashboard");
  };

  return (
    <main className="login-page">
      <div className="login-backdrop" aria-hidden />

      <section className="login-showcase">
        <p className="login-kicker">People operations made simple</p>
        <h1>Welcome back to your HR workspace</h1>
        <p className="login-description">
          Manage attendance, payroll, and employee records in one place with a cleaner, friendlier workflow for your team.
        </p>

        <div className="login-highlights">
          <article className="login-highlight">
            <span>Fast</span>
            <strong>2 min onboarding for new staff</strong>
          </article>
          <article className="login-highlight">
            <span>Reliable</span>
            <strong>Always-on access to daily records</strong>
          </article>
          <article className="login-highlight">
            <span>Secure</span>
            <strong>Role-based controls and audit trails</strong>
          </article>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <Typography.Title className="login-title" level={2}>
            Sign in
          </Typography.Title>
          <Typography.Paragraph className="login-subtitle">
            Continue to your HR dashboard
          </Typography.Paragraph>

          <Form<LoginFormValues>
            name="login-form"
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ remember: true }}
            requiredMark={false}
            size="large"
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[{ required: true, message: "Please enter your username." }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter your username"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password." }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </Form.Item>

            <div className="login-row">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
            </div>

            <Form.Item className="login-submit-wrap">
              <Button type="primary" htmlType="submit" block>
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <p className="login-footer">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
