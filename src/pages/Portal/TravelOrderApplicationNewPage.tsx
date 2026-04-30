import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { App, Button, Calendar, DatePicker, Form, Input, InputNumber, Select } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { useHrStore } from "../../store/hrStore";

export default function TravelOrderApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [calendarValue, setCalendarValue] = useState(dayjs());
  const employees = useHrStore((state) => state.employees);
  const profile = useHrStore((state) => state.profile);
  const addTravelOrder = useHrStore((state) => state.addTravelOrder);

  const currentEmployee = useMemo(
    () => employees.find((employee) => employee.id === profile.employeeId) || employees[0],
    [employees, profile.employeeId],
  );

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Special Work Arrangement" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Special Work Arrangement</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <p className="mb-3 text-[18px] font-normal text-slate-700">Setup</p>

            <Form
              form={form}
              layout="vertical"
              initialValues={{ session: "Whole Day", holidays: 0, type: "Travel Order" }}
              onFinish={(values) => {
                addTravelOrder({
                  employeeId: currentEmployee?.id,
                  destination: values.destination,
                  startDate: values.dates[0].format("YYYY-MM-DD"),
                  endDate: values.dates[1].format("YYYY-MM-DD"),
                  purpose: values.purpose,
                  type: values.type,
                  session: values.session,
                  holidays: Number(values.holidays || 0),
                });

                message.success("Special work arrangement submitted");
                navigate("/portal/travel-order");
              }}
            >
              <Form.Item name="type" rules={[{ required: true, message: "Please select arrangement type" }]}>
                <Select
                  placeholder="Select Work Arrangement Type"
                  options={[
                    { value: "Travel Order", label: "Travel Order" },
                    { value: "Field Assignment", label: "Field Assignment" },
                    { value: "Client Visit", label: "Client Visit" },
                  ]}
                />
              </Form.Item>

              <Form.Item name="destination" rules={[{ required: true, message: "Please enter destination" }]}>
                <Input placeholder="Destination" />
              </Form.Item>

              <Form.Item name="dates" rules={[{ required: true, message: "Please select dates" }]}>
                <DatePicker.RangePicker className="w-full" placeholder={["Select Dates", "Select Dates"]} />
              </Form.Item>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="session">
                  <Select
                    options={[
                      { value: "Whole Day", label: "Whole Day" },
                      { value: "AM", label: "AM" },
                      { value: "PM", label: "PM" },
                    ]}
                  />
                </Form.Item>

                <Form.Item name="holidays">
                  <InputNumber className="!w-full" min={0} placeholder="Holidays" />
                </Form.Item>
              </div>

              <Form.Item name="purpose" rules={[{ required: true, message: "Please enter purpose" }]}>
                <Input.TextArea rows={4} placeholder="Your purpose here..." />
              </Form.Item>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                <Button
                  htmlType="submit"
                  className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white"
                >
                  Save
                </Button>
                <Button danger className="!rounded-sm" onClick={() => navigate("/portal/travel-order")}>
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
