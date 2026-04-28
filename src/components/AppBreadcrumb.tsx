import { HomeOutlined, UserOutlined } from "@ant-design/icons";
import { Breadcrumb } from "antd";

type AppBreadcrumbProps = {
  parent: string;
  current: string;
};

export default function AppBreadcrumb({ parent, current }: AppBreadcrumbProps) {
  return (
    <Breadcrumb
      separator=">"
      className="text-sm"
      items={[
        {
          title: (
            <span className="inline-flex items-center text-[18px] text-slate-400">
              <HomeOutlined />
            </span>
          ),
        },
        {
          title: (
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <UserOutlined />
              <span>{parent}</span>
            </span>
          ),
        },
        { title: <span className="font-medium text-slate-900">{current}</span> },
      ]}
    />
  );
}
