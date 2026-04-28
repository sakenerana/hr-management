import { CalendarOutlined, CloseOutlined, PlusOutlined, SearchOutlined, StopOutlined } from "@ant-design/icons";
import { App, Button, DatePicker, Input, Select, Space, Table, Tag } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import AppBreadcrumb from "../../components/AppBreadcrumb";

const { RangePicker } = DatePicker;

const payrollConditionOptions = ["1st Payroll", "2nd Payroll"];
const frequencyOptions = ["Semi-Monthly", "Monthly", "Weekly"];
const pageSizeOptions = [10, 25, 50];

const initialPeriods = [
  {
    key: "1",
    period: "09/11/2025",
    condition: "1st Payroll",
    frequency: "Semi-Monthly",
    payrollDates: "09/11/2025 - 09/30/2025",
    user: "jcgonzaga",
    status: ["Approved", "Open"],
  },
];

export default function AttendancePage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(initialPeriods);
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [setupForm, setSetupForm] = useState({
    payrollPeriod: dayjs(),
    payrollCondition: "1st Payroll",
    frequency: "Semi-Monthly",
    payrollDates: [dayjs(), dayjs()],
  });

  const filteredRows = useMemo(
    () =>
      rows.filter((item) =>
        [item.period, item.condition, item.frequency, item.payrollDates, item.user].join(" ").toLowerCase().includes(search.toLowerCase()),
      ),
    [rows, search],
  );

  const addPeriod = () => {
    if (!setupForm.payrollPeriod || !setupForm.payrollDates?.[0] || !setupForm.payrollDates?.[1]) {
      message.warning("Please complete the period form before adding.");
      return;
    }

    const newRow = {
      key: `${Date.now()}`,
      period: setupForm.payrollPeriod.format("MM/DD/YYYY"),
      condition: setupForm.payrollCondition,
      frequency: setupForm.frequency,
      payrollDates: `${setupForm.payrollDates[0].format("MM/DD/YYYY")} - ${setupForm.payrollDates[1].format("MM/DD/YYYY")}`,
      user: "jcgonzaga",
      status: ["Approved", "Open"],
    };

    setRows((current) => [newRow, ...current]);
    message.success("Period added.");
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Administration" current="Periods" />
      </div>

      <div className="classic-module-shell rounded-sm border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CalendarOutlined className="text-slate-700" />
          <h1 className="mb-0 text-[24px] font-normal text-slate-900">Periods</h1>
        </div>

        <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_1fr_1fr_2fr_auto]">
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-800">Payroll Period</p>
            <DatePicker
              value={setupForm.payrollPeriod}
              onChange={(value) => setSetupForm((current) => ({ ...current, payrollPeriod: value || dayjs() }))}
              format="MM/DD/YYYY"
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-800">Payroll Condition</p>
            <Select
              value={setupForm.payrollCondition}
              onChange={(value) => setSetupForm((current) => ({ ...current, payrollCondition: value }))}
              options={payrollConditionOptions.map((item) => ({ value: item, label: item }))}
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-800">Frequency</p>
            <Select
              value={setupForm.frequency}
              onChange={(value) => setSetupForm((current) => ({ ...current, frequency: value }))}
              options={frequencyOptions.map((item) => ({ value: item, label: item }))}
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-800">Payroll Dates</p>
            <RangePicker
              value={setupForm.payrollDates as any}
              onChange={(value) => {
                const next = value?.[0] && value?.[1] ? value : [dayjs(), dayjs()];
                setSetupForm((current) => ({ ...current, payrollDates: next as any }));
              }}
              format="MM/DD/YYYY"
              className="w-full"
            />
          </div>
          <div className="flex items-end">
            <Button type="primary" icon={<PlusOutlined />} className="!rounded-sm !bg-sky-600 hover:!bg-sky-700" onClick={addPeriod}>
              Add
            </Button>
          </div>
        </div>

        <div className="mb-3 grid gap-3 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Show</span>
            <Select
              value={pageSize}
              onChange={setPageSize}
              options={pageSizeOptions.map((value) => ({ value, label: value }))}
              className="w-[82px]"
            />
            <span>entries</span>
          </div>
          <div />
          <div className="flex items-center gap-2 text-base text-slate-700">
            <span>Search:</span>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              allowClear
              prefix={<SearchOutlined />}
              className="w-[220px]"
            />
          </div>
        </div>

        <Table
          rowKey="key"
          size="small"
          dataSource={filteredRows}
          pagination={{ pageSize, position: ["bottomRight"] }}
          scroll={{ x: 980 }}
          columns={[
            { title: "Period", dataIndex: "period", width: 150 },
            { title: "Condition", dataIndex: "condition", width: 180 },
            { title: "Frequency", dataIndex: "frequency", width: 180 },
            { title: "Payroll Dates", dataIndex: "payrollDates", width: 280 },
            {
              title: "Status",
              dataIndex: "status",
              width: 190,
              render: (status: string[]) => (
                <Space size={6}>
                  {status.map((value) => (
                    <Tag key={value} className="!rounded-sm !border-0 !bg-emerald-600 !px-2 !py-0.5 !text-[12px] !font-semibold !text-white">
                      {value}
                    </Tag>
                  ))}
                </Space>
              ),
            },
            { title: "User", dataIndex: "user", width: 140 },
            {
              title: "Action",
              key: "action",
              width: 180,
              render: (_, record) => (
                <Space size={6}>
                  <Button
                    danger
                    icon={<CloseOutlined />}
                    className="!rounded-sm !border-0 !bg-red-500 !text-white hover:!bg-red-600 hover:!text-white"
                    onClick={() => message.info(`Closed period ${record.period}`)}
                  >
                    Close
                  </Button>
                  <Button
                    icon={<StopOutlined />}
                    className="!rounded-sm !border-0 !bg-amber-500 !text-white hover:!bg-amber-600 hover:!text-white"
                    onClick={() => message.info(`Cancelled period ${record.period}`)}
                  >
                    Cancel
                  </Button>
                </Space>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
