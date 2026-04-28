import { Button, Input, Select, Table } from "antd";
import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import ProfilePage from "../Profile/ProfilePage";

const postedPeriods = [
  {
    key: "2026-03-31",
    period: "03/31/2026",
    payrollDate: "Mar 11 2026 - Mar 25 2026",
    payrollCondition: "2nd Payroll",
    postedOn: "Mar 30 2026 10:48:23 AM",
  },
  {
    key: "2026-03-15",
    period: "03/15/2026",
    payrollDate: "Feb 26 2026 - Mar 10 2026",
    payrollCondition: "1st Payroll",
    postedOn: "Mar 13 2026 12:16:04 PM",
  },
  {
    key: "2026-02-28",
    period: "02/28/2026",
    payrollDate: "Feb 11 2026 - Feb 25 2026",
    payrollCondition: "2nd Payroll",
    postedOn: "Feb 27 2026 03:29:18 PM",
  },
  {
    key: "2026-02-15",
    period: "02/15/2026",
    payrollDate: "Jan 26 2026 - Feb 10 2026",
    payrollCondition: "1st Payroll",
    postedOn: "Feb 13 2026 07:18:07 AM",
  },
  {
    key: "2026-01-31",
    period: "01/31/2026",
    payrollDate: "Jan 11 2026 - Jan 25 2026",
    payrollCondition: "2nd Payroll",
    postedOn: "Jan 28 2026 08:00:44 PM",
  },
  {
    key: "2026-01-15",
    period: "01/15/2026",
    payrollDate: "Dec 26 2025 - Jan 10 2026",
    payrollCondition: "1st Payroll",
    postedOn: "Jan 14 2026 12:48:27 PM",
  },
  {
    key: "2025-12-31",
    period: "12/31/2025",
    payrollDate: "Dec 11 2025 - Dec 25 2025",
    payrollCondition: "2nd Payroll",
    postedOn: "Dec 27 2025 05:59:04 PM",
  },
  {
    key: "2025-12-15",
    period: "12/15/2025",
    payrollDate: "Nov 26 2025 - Dec 10 2025",
    payrollCondition: "1st Payroll",
    postedOn: "Dec 12 2025 04:15:17 PM",
  },
  {
    key: "2025-11-30",
    period: "11/30/2025",
    payrollDate: "Nov 11 2025 - Nov 25 2025",
    payrollCondition: "2nd Payroll",
    postedOn: "Nov 28 2025 02:04:30 PM",
  },
  {
    key: "2025-11-15",
    period: "11/15/2025",
    payrollDate: "Oct 26 2025 - Nov 10 2025",
    payrollCondition: "1st Payroll",
    postedOn: "Nov 14 2025 05:33:35 PM",
  },
  {
    key: "2025-10-31",
    period: "10/31/2025",
    payrollDate: "Oct 11 2025 - Oct 25 2025",
    payrollCondition: "2nd Payroll",
    postedOn: "Oct 29 2025 06:44:18 PM",
  },
  {
    key: "2025-10-15",
    period: "10/15/2025",
    payrollDate: "Sep 26 2025 - Oct 10 2025",
    payrollCondition: "1st Payroll",
    postedOn: "Oct 14 2025 09:12:40 AM",
  },
];

const monitoringRows = [
  {
    key: "m-2026-03-31",
    date: "03/31/2026",
    schedIn1: "08:00 AM | 08:07:51 AM",
    schedOut1: "12:00 PM |",
    schedIn2: "01:00 PM |",
    schedOut2: "06:30 PM | 06:32:15 PM",
    schedIn3: "---|---",
    schedOut3: "---|---",
    wh: "0",
    lt: "0",
    ut: "0",
  },
  {
    key: "m-2026-03-30",
    date: "03/30/2026",
    schedIn1: "08:00 AM | 08:06:07 AM",
    schedOut1: "12:00 PM |",
    schedIn2: "01:00 PM |",
    schedOut2: "06:30 PM | 06:31:56 PM",
    schedIn3: "---|---",
    schedOut3: "---|---",
    wh: "0",
    lt: "0",
    ut: "0",
  },
  {
    key: "m-2026-03-27",
    date: "03/27/2026",
    schedIn1: "08:00 AM | 08:06:04 AM",
    schedOut1: "12:00 PM |",
    schedIn2: "01:00 PM |",
    schedOut2: "07:00 PM |",
    schedIn3: "---|---",
    schedOut3: "---|---",
    wh: "0",
    lt: "0",
    ut: "0",
  },
  {
    key: "m-2026-03-26",
    date: "03/26/2026",
    schedIn1: "08:00 AM | 08:07:58 AM",
    schedOut1: "12:00 PM |",
    schedIn2: "01:00 PM |",
    schedOut2: "06:30 PM | 06:33:01 PM",
    schedIn3: "---|---",
    schedOut3: "---|---",
    wh: "0",
    lt: "0",
    ut: "0",
  },
];

const inquiryRows = [
  { key: "i-1", date: "2026-03-30", time: "08:06:07 AM", source: "BIOMETRIC" },
  { key: "i-2", date: "2026-03-30", time: "06:31:56 PM", source: "BIOMETRIC" },
  { key: "i-3", date: "2026-03-31", time: "08:07:51 AM", source: "BIOMETRIC" },
  { key: "i-4", date: "2026-03-31", time: "06:32:15 PM", source: "BIOMETRIC" },
];

const viewMeta = {
  posted: {
    title: "DTR",
    crumb: "Posted",
    sectionTitle: "Payroll Summary",
    defaultPageSize: 10,
  },
  monitoring: {
    title: "DTR",
    crumb: "Monitoring",
    sectionTitle: "Attendance Monitoring",
    defaultPageSize: 25,
  },
  inquiry: {
    title: "DTR",
    crumb: "Inquiry",
    sectionTitle: "Inquiry Logs",
    defaultPageSize: 10,
  },
};

export default function DashboardPage() {
  const location = useLocation();
  const view = new URLSearchParams(location.search).get("dtr");
  const meta = viewMeta[view] || viewMeta.posted;
  const [pageSize, setPageSize] = useState(meta.defaultPageSize);
  const [search, setSearch] = useState("");
  const [range, setRange] = useState("03/29/2026 - 04/01/2026");

  if (!view) {
    return <ProfilePage />;
  }

  const baseRows = useMemo(() => {
    if (view === "monitoring") {
      return monitoringRows;
    }

    if (view === "inquiry") {
      return inquiryRows;
    }

    return postedPeriods;
  }, [view]);

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return baseRows;
    }

    return baseRows.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [baseRows, search]);

  const columns = useMemo(() => {
    if (view === "monitoring") {
      return [
        {
          title: "Date",
          dataIndex: "date",
          render: (value) => <span className="text-blue-600">{value}</span>,
        },
        { title: "Sched | In 1", dataIndex: "schedIn1" },
        { title: "Sched | Out 1", dataIndex: "schedOut1" },
        { title: "Sched | In 2", dataIndex: "schedIn2" },
        { title: "Sched | Out 2", dataIndex: "schedOut2" },
        { title: "Sched | In 3", dataIndex: "schedIn3" },
        { title: "Sched | Out 3", dataIndex: "schedOut3" },
        { title: "WH", dataIndex: "wh", width: 72 },
        { title: "Lt", dataIndex: "lt", width: 72 },
        { title: "UT", dataIndex: "ut", width: 72 },
      ];
    }

    if (view === "inquiry") {
      return [
        { title: "Date", dataIndex: "date" },
        { title: "Time", dataIndex: "time" },
        { title: "Source", dataIndex: "source" },
      ];
    }

    return [
      {
        title: "Period",
        dataIndex: "period",
        render: (value) => <span className="text-blue-600">{value}</span>,
      },
      { title: "Payroll Date", dataIndex: "payrollDate" },
      { title: "Payroll Condition", dataIndex: "payrollCondition" },
      { title: "Posted On", dataIndex: "postedOn" },
    ];
  }, [view]);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">        <AppBreadcrumb parent="DTR" current={meta.crumb} />
      </div>

      <div className="rounded-sm border border-slate-200 border-t-2 border-t-sky-500 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="mb-0 text-xl font-normal text-slate-900">{meta.sectionTitle}</h2>
        </div>

        <div className="px-5 py-5">
          {view === "inquiry" ? (
            <div className="mb-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2 md:w-[474px]">
                <span className="text-sm font-medium text-slate-700">Range</span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Input value={range} onChange={(event) => setRange(event.target.value)} className="sm:w-[365px]" />
                  <Button type="primary" className="!bg-sky-500 hover:!bg-sky-600">Search</Button>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span>Show</span>
                  <Select
                    value={pageSize}
                    onChange={setPageSize}
                    options={[10, 25, 50].map((value) => ({ value, label: value }))}
                    className="w-[74px]"
                  />
                  <span>entries</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span>Search:</span>
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-[220px]" />
      </div>
              </div>
            </div>
          ) : (
            <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Show</span>
                <Select
                  value={pageSize}
                  onChange={setPageSize}
                  options={[10, 25, 50].map((value) => ({ value, label: value }))}
                  className="w-[74px]"
                />
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>Search:</span>
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-[220px]" />
      </div>
            </div>
          )}

          <Table
            rowKey="key"
            dataSource={filteredRows}
            columns={columns}
            pagination={{ pageSize, position: ["bottomRight"] }}
            scroll={{ x: view === "monitoring" ? 1400 : 980 }} />
      </div>
      </div>
    </div>
  );
}
