import dayjs from "dayjs";

export const getAttendanceStatus = (timeIn) => {
  if (!timeIn) return "Absent";
  return timeIn > "09:00" ? "Late" : "Present";
};

export const currency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export const formatDate = (date) => dayjs(date).format("MMM DD, YYYY");

export const createId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
