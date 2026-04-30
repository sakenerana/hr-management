import { DeleteOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";
import { App, Button, Calendar, DatePicker, Form, Input, Select, Table } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

type ShiftDateRow = {
  key: string;
  day: string;
  month: string;
  date: string;
  year: string;
  iso: string;
};

export default function ChangeShiftApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [calendarValue, setCalendarValue] = useState(dayjs());
  const [shiftDates, setShiftDates] = useState<ShiftDateRow[]>([]);
  const employees = useHrStore((state) => state.employees);
  const profile = useHrStore((state) => state.profile);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  const addDate = () => {
    const selectedDate = form.getFieldValue("dateToAdd");
    if (!selectedDate) {
      message.warning("Please select a date first");
      return;
    }

    const iso = selectedDate.format("YYYY-MM-DD");
    const exists = shiftDates.some((item) => item.iso === iso);
    if (exists) {
      message.info("Date already added");
      return;
    }

    const newRow: ShiftDateRow = {
      key: iso,
      day: selectedDate.format("dddd"),
      month: selectedDate.format("MMMM"),
      date: selectedDate.format("DD"),
      year: selectedDate.format("YYYY"),
      iso,
    };

    setShiftDates((prev) => [...prev, newRow]);
    form.setFieldValue("dateToAdd", null);
  };

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Change Shift" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Change Shift</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

            <Form
              form={form}
              layout="vertical"
              onFinish={(values) => {
                if (!shiftDates.length) {
                  message.warning("Please add at least one date");
                  return;
                }

                message.success("Change shift request submitted");
                navigate("/portal/change-shift");
              }}
            >
              <div className="mb-2 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
                <Form.Item name="dateToAdd" className="!mb-0">
                  <DatePicker className="w-full" placeholder="Select Dates" />
                </Form.Item>
                <Button
                  type="primary"
                  className="!rounded-sm !border-0 !bg-emerald-600 hover:!bg-emerald-700"
                  onClick={addDate}
                >
                  Add Date
                </Button>
              </div>

              <p className="mb-2 text-sm font-semibold text-slate-700">Dates:</p>

              <Table
                rowKey="key"
                size="small"
                className="mb-3"
                dataSource={shiftDates}
                pagination={false}
                locale={{ emptyText: "No dates added yet" }}
                columns={[
                  { title: "Day", dataIndex: "day" },
                  { title: "Month", dataIndex: "month" },
                  { title: "Date", dataIndex: "date" },
                  { title: "Year", dataIndex: "year" },
                  {
                    title: "Action",
                    dataIndex: "action",
                    width: 90,
                    render: (_, record) => (
                      <Button
                        danger
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => setShiftDates((prev) => prev.filter((item) => item.key !== record.key))}
                      />
                    ),
                  },
                ]}
              />

              <Form.Item name="scheduleTemplate" rules={[{ required: true, message: "Please select schedule template" }]}>
                <Select
                  placeholder="Select Schedule Template"
                  options={[
                    { value: "Regular Shift (08:00 - 17:00)", label: "Regular Shift (08:00 - 17:00)" },
                    { value: "Mid Shift (10:00 - 19:00)", label: "Mid Shift (10:00 - 19:00)" },
                    { value: "Night Shift (22:00 - 07:00)", label: "Night Shift (22:00 - 07:00)" },
                  ]}
                />
              </Form.Item>

              <Form.Item name="reason" rules={[{ required: true, message: "Please enter your reason" }]}>
                <Input.TextArea rows={4} placeholder="Your reason here..." />
              </Form.Item>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                <Button
                  htmlType="submit"
                  className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
                >
                  Save
                </Button>
                <Button danger className="!rounded-sm" onClick={() => navigate("/portal/change-shift")}>
                  Cancel
                </Button>
              </div>
            </Form>
          </div>
        </section>

        <section className="leave-new-calendar rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Calendar</h2>
          </div>
          <div className="mb-4 flex flex-col gap-3 border-b border-slate-200 px-4 pb-4 pt-4 md:flex-row md:items-center md:justify-between">
            <h3 className="mb-0 text-xl font-semibold text-slate-950">{calendarValue.format("MMMM YYYY")}</h3>
            <div className="flex items-center gap-2">
              <Button className="!rounded-sm" icon={<LeftOutlined />} onClick={() => setCalendarValue((v) => v.subtract(1, "month"))} />
              <Button className="!rounded-sm" onClick={() => setCalendarValue(dayjs())}>Current Month</Button>
              <Button className="!rounded-sm" icon={<RightOutlined />} onClick={() => setCalendarValue((v) => v.add(1, "month"))} />
            </div>
          </div>
          <Calendar
            value={calendarValue}
            onPanelChange={(value) => setCalendarValue(value)}
            onSelect={(value) => setCalendarValue(value)}
            headerRender={() => null}
            fullscreen
            fullCellRender={(value) => {
              const isCurrentMonth = value.month() === calendarValue.month();
              const isToday = value.isSame(dayjs(), "day");
              const isSelected = shiftDates.some((item) => item.iso === value.format("YYYY-MM-DD"));

              return (
                <div className={`profile-calendar-cell ${isCurrentMonth ? "current" : "muted"} ${isToday ? "today" : ""}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="profile-calendar-number">{value.date()}</span>
                    {isToday ? <span className="profile-calendar-pill">Today</span> : null}
                  </div>
                  {isSelected ? <span className="profile-calendar-event event-attendance">Selected</span> : null}
                </div>
              );
            }}
          />
        </section>
      </div>
    </div>
  );
}
