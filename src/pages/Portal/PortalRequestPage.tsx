import {
  CalendarOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  HomeOutlined,
  PlusOutlined,
  PrinterOutlined,
  SendOutlined,
  SwapOutlined,
  UserOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { App, Breadcrumb, Button, Input, Modal, Select, Space, Table, Tag } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useHrStore } from "../../store/hrStore";
import { formatDate } from "../../utils/hrUtils";
import LeaveFormModal from "../Leaves/LeaveFormModal";
import PortalRequestModal from "./PortalRequestModal";

const requestConfig = {
  leave: {
    title: "Leave Application",
    noun: "leave request",
    icon: <CalendarOutlined />,
    createLabel: "Create New",
    breadcrumb: "Leave Application",
  },
  overtime: {
    title: "Overtime Application",
    noun: "overtime request",
    icon: <ClockCircleOutlined />,
    createLabel: "Create New",
    breadcrumb: "Overtime Application",
  },
  undertime: {
    title: "Undertime Application",
    noun: "undertime request",
    icon: <ClockCircleOutlined />,
    createLabel: "Create New",
    breadcrumb: "Undertime Application",
  },
  "travel-order": {
    title: "Special Work Arrangement",
    noun: "travel order",
    icon: <SendOutlined />,
    createLabel: "Create New",
    breadcrumb: "Special Work Arrangement",
  },
  "change-shift": {
    title: "Change Shift",
    noun: "shift change request",
    icon: <SwapOutlined />,
    createLabel: "Create New",
    breadcrumb: "Change Shift",
  },
  complaint: {
    title: "Complaint Application",
    noun: "complaint",
    icon: <FileTextOutlined />,
    createLabel: "Create New",
    breadcrumb: "Complaint Application",
  },
  advances: {
    title: "Advances Application",
    noun: "advance request",
    icon: <WalletOutlined />,
    createLabel: "Create New",
    breadcrumb: "Advances Application",
  },
};

const adminStyleTypes = ["leave", "overtime", "undertime", "travel-order", "change-shift", "complaint", "advances"];

export default function PortalRequestPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { requestType = "leave" } = useParams();
  const config = requestConfig[requestType] || requestConfig.leave;
  const employees = useHrStore((state) => state.employees);
  const leaves = useHrStore((state) => state.leaves);
  const overtimeRequests = useHrStore((state) => state.overtimeRequests);
  const undertimeRequests = useHrStore((state) => state.undertimeRequests);
  const travelOrders = useHrStore((state) => state.travelOrders);
  const profile = useHrStore((state) => state.profile);
  const applyLeave = useHrStore((state) => state.applyLeave);
  const addOvertimeRequest = useHrStore((state) => state.addOvertimeRequest);
  const addUndertimeRequest = useHrStore((state) => state.addUndertimeRequest);
  const addTravelOrder = useHrStore((state) => state.addTravelOrder);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pageSize, setPageSize] = useState(10);
  const [open, setOpen] = useState(false);
  const [showPlaceholderModal, setShowPlaceholderModal] = useState(false);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  const rawData = useMemo(() => {
    switch (requestType) {
      case "leave":
        return leaves
          .filter((item) => item.employeeId === currentEmployee?.id)
          .map((item) => ({
            ...item,
            employeeName: currentEmployee?.name,
            filedAt: item.startDate,
            attachment: "-",
          }));
      case "overtime":
        return overtimeRequests
          .filter((item) => item.employeeId === currentEmployee?.id)
          .map((item) => ({
            ...item,
            employeeName: currentEmployee?.name,
            type: "Regular",
            minutes: Math.round((item.hours || 0) * 60),
            from: "18:00",
            to: dayjs(`2000-01-01T18:00`).add(item.hours || 0, "hour").format("HH:mm"),
            attachment: "-",
            dateFiled: item.filedAt,
          }));
      case "undertime":
        return undertimeRequests
          .filter((item) => item.employeeId === currentEmployee?.id)
          .map((item) => ({
            ...item,
            employeeName: currentEmployee?.name,
            minutes: Math.round((item.hours || 0) * 60),
            dateFiled: item.filedAt,
          }));
      case "travel-order":
        return travelOrders
          .filter((item) => item.employeeId === currentEmployee?.id)
          .map((item) => ({
            ...item,
            employeeName: currentEmployee?.name,
            attachment: "-",
            dateFiled: item.filedAt,
            totalDays: dayjs(item.endDate).diff(dayjs(item.startDate), "day") + 1,
            reason: item.purpose,
            filed: item.filedAt,
          }));
      case "change-shift":
        return [];
      case "complaint":
        return [];
      case "advances":
        return [];
      default:
        return [];
    }
  }, [currentEmployee?.id, currentEmployee?.name, leaves, overtimeRequests, requestType, travelOrders, undertimeRequests]);

  const dataSource = useMemo(() => {
    return rawData.filter((item) => {
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      const term = search.trim().toLowerCase();
      const haystack = JSON.stringify(item).toLowerCase();
      const matchesSearch = term.length === 0 || haystack.includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [rawData, search, statusFilter]);

  const counters = useMemo(() => ({
    Approved: rawData.filter((item) => item.status === "Approved").length,
    Rejected: rawData.filter((item) => item.status === "Rejected").length,
    Pending: rawData.filter((item) => item.status === "Pending").length,
    Cancelled: rawData.filter((item) => item.status === "Cancelled").length,
  }), [rawData]);

  const statusTabs = ["undertime", "change-shift", "complaint", "advances"].includes(requestType)
    ? [
        { key: "Approved", label: "Approved", value: counters.Approved },
        { key: "Rejected", label: "Disapproved", value: counters.Rejected },
        { key: "Pending", label: "Pending", value: counters.Pending },
      ]
    : [
        { key: "Approved", label: "Approved", value: counters.Approved },
        { key: "Rejected", label: "Disapproved", value: counters.Rejected },
        { key: "Pending", label: "Pending", value: counters.Pending },
        { key: "Cancelled", label: "Cancelled", value: counters.Cancelled },
      ];

  const adminColumns = useMemo(() => {
    if (requestType === "leave") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "Type", dataIndex: "type" },
        { title: "From", dataIndex: "startDate", render: (value) => formatDate(value) },
        { title: "To", dataIndex: "endDate", render: (value) => formatDate(value) },
        { title: "Days(Total) / Hours", render: (_, record) => `${dayjs(record.endDate).diff(dayjs(record.startDate), "day") + 1} day(s)` },
        { title: "Reason", dataIndex: "reason" },
        { title: "Attachment", dataIndex: "attachment" },
        { title: "Filed", dataIndex: "filedAt", render: (value) => formatDate(value) },
        { title: "Status", dataIndex: "status", render: renderStatus },
        { title: "Action", render: () => <span className="text-slate-400">View</span> },
      ];
    }

    if (requestType === "overtime") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "Type", dataIndex: "type" },
        { title: "Minutes", dataIndex: "minutes" },
        { title: "From", dataIndex: "from" },
        { title: "To", dataIndex: "to" },
        { title: "Reason", dataIndex: "reason" },
        { title: "Attachment", dataIndex: "attachment" },
        { title: "Date Filed", dataIndex: "dateFiled", render: (value) => formatDate(value) },
        { title: "Status", dataIndex: "status", render: renderStatus },
        { title: "Action", render: () => <span className="text-slate-400">View</span> },
      ];
    }

    if (requestType === "undertime") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "No. of Minutes", dataIndex: "minutes" },
        { title: "Reason", dataIndex: "reason" },
        { title: "Date Filed", dataIndex: "dateFiled", render: (value) => formatDate(value) },
        { title: "Status", dataIndex: "status", render: renderStatus },
      ];
    }

    if (requestType === "change-shift") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "Reason", dataIndex: "reason" },
        { title: "Schedule Template", dataIndex: "scheduleTemplate" },
        { title: "Dates", dataIndex: "dates" },
        { title: "Filed", dataIndex: "filedAt", render: (value) => formatDate(value) },
        { title: "Status", dataIndex: "status", render: renderStatus },
      ];
    }

    if (requestType === "complaint") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "Complaint Type", dataIndex: "complaintType" },
        { title: "Details", dataIndex: "details" },
        { title: "Filed", dataIndex: "filedAt", render: (value) => formatDate(value) },
        { title: "Status", dataIndex: "status", render: renderStatus },
      ];
    }

    if (requestType === "advances") {
      return [
        { title: "Employee", dataIndex: "employeeName" },
        { title: "Type", dataIndex: "type" },
        { title: "Amount", dataIndex: "amount" },
        { title: "Reason", dataIndex: "reason" },
        { title: "Status", dataIndex: "status", render: renderStatus },
      ];
    }

    return [
      { title: "Employee", dataIndex: "employeeName" },
      { title: "Destination", dataIndex: "destination" },
      { title: "From", dataIndex: "startDate", render: (value) => formatDate(value) },
      { title: "To", dataIndex: "endDate", render: (value) => formatDate(value) },
      { title: "Days(Total)", dataIndex: "totalDays", render: (value) => `${value} day(s)` },
      { title: "Reason", dataIndex: "reason" },
      { title: "Attachment", dataIndex: "attachment" },
      { title: "Filed", dataIndex: "filed", render: (value) => formatDate(value) },
      { title: "Status", dataIndex: "status", render: renderStatus },
      { title: "Action", render: () => <span className="text-slate-400">View</span> },
    ];
  }, [requestType]);

  const isFunctional = adminStyleTypes.includes(requestType);

  if (isFunctional) {
    return (
      <div className="space-y-2 px-0.5 py-0">
        <div className="flex items-center">
          <Breadcrumb
            separator=">"
            className="text-sm"
            items={[
              {
                title: (
                  <span className="inline-flex items-center text-[20px] text-slate-400">
                    <HomeOutlined />
                  </span>
                ),
              },
              {
                title: (
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <UserOutlined />
                    <span>Application List</span>
                  </span>
                ),
              },
              { title: <span className="font-medium text-slate-900">{config.breadcrumb}</span> },
            ]}
          />
        </div>

        <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-0 overflow-hidden rounded-sm border border-slate-200">
              {statusTabs.map((item) => {
                const active = statusFilter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setStatusFilter(item.key)}
                    className={`leave-status-tab !gap-2 !px-3 !py-2 !text-[13px] ${active ? "leave-status-tab-active" : ""}`}
                  >
                    <span className="leave-status-count">{item.value}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  if (["change-shift", "complaint", "advances"].includes(requestType)) {
                    setShowPlaceholderModal(true);
                  } else {
                    setOpen(true);
                  }
                }}
                className="!h-9 !rounded-md !bg-green-600 !px-3.5 hover:!bg-green-700"
              >
                Create New
              </Button>
              {requestType !== "change-shift" ? <Button icon={<PrinterOutlined />} className="!h-9 !rounded-md !px-3.5">Print</Button> : null}
            </div>
          </div>

          <div className="px-4 py-4">
            <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={[10, 25, 50].map((value) => ({ value, label: value }))}
                  className="w-[70px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-[180px]" />
      </div>
            </div>

            <Table
              rowKey="id"
              dataSource={dataSource}
              columns={adminColumns}
              pagination={{ pageSize, position: ["bottomRight"] }}
              locale={{ emptyText: "No data available in table" }}
              scroll={{ x: requestType === "undertime" ? 960 : requestType === "travel-order" ? 1360 : requestType === "change-shift" ? 1120 : requestType === "complaint" ? 1080 : requestType === "advances" ? 1080 : 1280 }} />
      </div>
        </div>

        <LeaveFormModal
          open={open && requestType === "leave"}
          employees={[currentEmployee]}
          onCancel={() => setOpen(false)}
          onSubmit={(values) => {
            applyLeave(values);
            message.success("Leave request submitted");
            setOpen(false);
          }}
        />

        <PortalRequestModal
          open={open && ["overtime", "undertime", "travel-order"].includes(requestType)}
          requestType={requestType}
          onCancel={() => setOpen(false)}
          onSubmit={(values) => {
            const payload = { ...values, employeeId: currentEmployee.id };

            if (requestType === "overtime") {
              addOvertimeRequest(payload);
              message.success("Overtime request submitted");
            } else if (requestType === "undertime") {
              addUndertimeRequest(payload);
              message.success("Undertime request submitted");
            } else if (requestType === "travel-order") {
              addTravelOrder(payload);
              message.success("Travel order submitted");
            }

            setOpen(false);
          }} />
      </div>
    );
  }

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Employee Portal</p>
            <h1 className="mb-1 flex items-center gap-3 text-3xl font-semibold tracking-tight text-slate-950">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-lg text-blue-700">{config.icon}</span>
              <span>{config.title}</span>
            </h1>
            <p className="mb-0 text-sm text-slate-500">
              Manage your {config.noun}s, review status history, and submit new records from one place.
            </p>
          </div>
          <Space wrap>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setShowPlaceholderModal(true)}>
              {config.createLabel}
            </Button>
            <Button icon={<PrinterOutlined />}>Print</Button>
            <Button onClick={() => navigate("/portal")}>Portal Home</Button>
          </Space>
        </div>
      </div>

      <Modal
        open={showPlaceholderModal}
        title={config.createLabel}
        onCancel={() => setShowPlaceholderModal(false)}
        onOk={() => setShowPlaceholderModal(false)}
        okText="Close"
        cancelButtonProps={{ style: { display: "none" } }}
      >
        <p className="mb-0 text-sm text-slate-600">
          This module has the portal page and navigation in place. I can build a full form and store workflow for it next.
        </p>
      </Modal>
    </div>
  );
}

function renderStatus(status) {
  const colorMap = {
    Approved: "green",
    Rejected: "red",
    Pending: "gold",
    Cancelled: "default",
  };

  return <Tag color={colorMap[status] || "default"}>{status}</Tag>;
}
