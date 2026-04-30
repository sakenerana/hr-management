import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { App, Button, Calendar, Form, Input, InputNumber, Select } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";

export default function AdvancesApplicationNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [calendarValue, setCalendarValue] = useState(dayjs());

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Advances Application" current="New" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-emerald-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Advances Application</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="mb-0 text-[18px] font-normal text-slate-700">Setup</p>
              <p className="mb-0 text-sm font-semibold text-slate-700">Please Wait, Loading resources..</p>
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={() => {
                message.success("Advances request submitted");
                navigate("/portal/advances");
              }}
            >
              <Form.Item name="type" rules={[{ required: true, message: "Please select advances type" }]}>
                <Select
                  placeholder="Select Advances Type"
                  options={[
                    { value: "Salary Advance", label: "Salary Advance" },
                    { value: "Emergency Cash Advance", label: "Emergency Cash Advance" },
                    { value: "Travel Cash Advance", label: "Travel Cash Advance" },
                  ]}
                />
              </Form.Item>

              <Form.Item name="amount" rules={[{ required: true, message: "Please enter amount" }]}>
                <InputNumber className="!w-full" min={1} placeholder="Amount" />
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
                <Button danger className="!rounded-sm" onClick={() => navigate("/portal/advances")}>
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
