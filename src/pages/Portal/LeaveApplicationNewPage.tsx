import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { App, Button, Calendar, DatePicker, Form, Input, Radio, Select } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

export default function LeaveApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [calendarValue, setCalendarValue] = useState(dayjs());
  const employees = useHrStore((state) => state.employees);
  const profile = useHrStore((state) => state.profile);
  const applyLeave = useHrStore((state) => state.applyLeave);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  return (
    <div className="space-y-2 px-0.5 py-0">
      <div className="flex items-center justify-between">
        <AppBreadcrumb parent="Leave Application" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="leave-new-calendar rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Leave Application</h2>
          </div>
          <div className="px-4 py-4">
            <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

            <Form
              form={form}
              layout="vertical"
              onFinish={(values) => {
                applyLeave({
                  employeeId: currentEmployee?.id,
                  type: values.type,
                  startDate: values.dates[0].format("YYYY-MM-DD"),
                  endDate: values.dates[1].format("YYYY-MM-DD"),
                  reason: values.reason,
                });
                message.success("Leave request submitted");
                navigate("/portal/leave");
              }}
            >
              <Form.Item name="type" rules={[{ required: true, message: "Please select leave type" }]}>
                <Select
                  placeholder="Select Leave Type"
                  className="w-full"
                  options={[
                    { value: "Vacation", label: "Vacation" },
                    { value: "Sick Leave", label: "Sick Leave" },
                    { value: "Personal Leave", label: "Personal Leave" },
                    { value: "Emergency", label: "Emergency" },
                  ]}
                />
              </Form.Item>

              <Form.Item name="dates" rules={[{ required: true, message: "Please select dates" }]}>
                <DatePicker.RangePicker className="w-full" />
              </Form.Item>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="timeType" initialValue="whole-day">
                  <Radio.Group className="w-full">
                    <div className="flex h-[34px] items-center rounded-sm border border-slate-300 px-3">
                      <Radio value="am-pm" className="mr-3">
                        AM/PM:
                      </Radio>
                      <span className="text-slate-700">Whole Day</span>
                    </div>
                  </Radio.Group>
                </Form.Item>

              <Form.Item name="attachment">
                <Input type="file" />
              </Form.Item>
              </div>

              <Form.Item name="reason" rules={[{ required: true, message: "Please enter your reason" }]}>
                <Input.TextArea rows={6} placeholder="Your reason here..." />
              </Form.Item>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                <Button
                  htmlType="submit"
                  className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
                >
                  Save
                </Button>
                <Button
                  danger
                  className="!rounded-sm"
                  onClick={() => navigate("/portal/leave")}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          </div>
        </section>

        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-amber-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Calendar</h2>
          </div>
          <div className="mb-4 flex flex-col gap-3 border-b border-slate-200 px-4 pb-4 pt-4 md:flex-row md:items-center md:justify-between">
            <h3 className="mb-0 text-xl font-semibold text-slate-950">{calendarValue.format("MMMM YYYY")}</h3>
            <div className="flex items-center gap-2">
              <Button
                className="!rounded-sm"
                icon={<LeftOutlined />}
                onClick={() => setCalendarValue((value) => value.subtract(1, "month"))}
              />
              <Button className="!rounded-sm" onClick={() => setCalendarValue(dayjs())}>
                Current Month
              </Button>
              <Button
                className="!rounded-sm"
                icon={<RightOutlined />}
                onClick={() => setCalendarValue((value) => value.add(1, "month"))}
              />
            </div>
          </div>
          <Calendar
            value={calendarValue}
            onSelect={setCalendarValue}
            onPanelChange={(value) => setCalendarValue(value)}
            headerRender={() => null}
            fullscreen
            fullCellRender={(value) => {
              const isCurrentMonth = value.month() === calendarValue.month();
              const isToday = value.isSame(dayjs(), "day");

              return (
                <div className={`profile-calendar-cell ${isCurrentMonth ? "current" : "muted"} ${isToday ? "today" : ""}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="profile-calendar-number">{value.date()}</span>
                    {isToday ? <span className="profile-calendar-pill">Today</span> : null}
                  </div>
                </div>
              );
            }}
          />
        </section>
      </div>
    </div>
  );
}
