import { Card, Statistic } from "antd";

export default function StatCard({ title, value, suffix, accent }) {
  return (
    <Card
      bordered={false}
      className="rounded-sm !bg-white/80 !shadow-panel dark:!bg-slate-900/80"
      styles={{ body: { padding: 20 } }}
    >
      <div
        className="mb-4 h-2 w-20 rounded-sm"
        style={{ background: accent || "linear-gradient(90deg,#2563eb,#60a5fa)" }}
      />
      <Statistic title={title} value={value} suffix={suffix} />
    </Card>
  );
}
