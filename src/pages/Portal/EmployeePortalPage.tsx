import {
  CalendarOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  FileTextOutlined,
  SendOutlined,
  SwapOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Card } from "antd";
import { Link } from "react-router-dom";

const portalCards = [
  {
    title: "Leave Requests",
    description: "Apply for vacation, sick leave, and personal time with approval tracking.",
    icon: <CalendarOutlined />,
    to: "/portal/leave",
  },
  {
    title: "Overtime",
    description: "Submit rendered overtime hours and monitor approval progress.",
    icon: <ClockCircleOutlined />,
    to: "/portal/overtime",
  },
  {
    title: "Undertime",
    description: "Log undertime requests and include supporting explanations.",
    icon: <ClockCircleOutlined />,
    to: "/portal/undertime",
  },
  {
    title: "Travel Orders",
    description: "Request official travel assignments with destination and schedule details.",
    icon: <SendOutlined />,
    to: "/portal/travel-order",
  },
  {
    title: "Change Shift",
    description: "Ask for schedule changes and keep shift adjustments documented.",
    icon: <SwapOutlined />,
    to: "/portal/change-shift",
  },
  {
    title: "Complaint",
    description: "File employee concerns in a dedicated and trackable workflow.",
    icon: <FileTextOutlined />,
    to: "/portal/complaint",
  },
  {
    title: "Advances",
    description: "Request approved cash advances and keep payroll references aligned.",
    icon: <DollarOutlined />,
    to: "/portal/advances",
  },
  {
    title: "My Profile",
    description: "Review personal, employment, and compliance information in one place.",
    icon: <UserOutlined />,
    to: "/profile",
  },
];

export default function EmployeePortalPage() {
  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Employee Portal</p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-slate-950">Self-Service Requests</h1>
        <p className="mb-0 max-w-3xl text-sm text-slate-500">
          Access your employee-facing workflows for leave, overtime, undertime, travel orders, shift changes, complaints, and payroll-related requests.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {portalCards.map((card) => (
          <Link key={card.title} to={card.to} className="block">
            <Card hoverable bordered={false} className="h-full rounded-sm border border-slate-200 !shadow-sm">
              <div className="flex h-full flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-blue-50 text-xl text-blue-700">
                  {card.icon}
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-slate-900">{card.title}</h3>
                  <p className="mb-0 text-sm leading-6 text-slate-500">{card.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
