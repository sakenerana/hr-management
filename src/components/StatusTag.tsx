import { Tag } from "antd";

const statusColors = {
  Active: "green",
  Inactive: "default",
  "On Leave": "gold",
  Present: "green",
  Late: "orange",
  Absent: "red",
  Pending: "gold",
  Approved: "green",
  Rejected: "red"
};

export default function StatusTag({ value }) {
  return <Tag color={statusColors[value] || "blue"}>{value}</Tag>;
}
