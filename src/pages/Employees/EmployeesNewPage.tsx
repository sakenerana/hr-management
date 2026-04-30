import { App, Button, DatePicker, Form, Input, Select, Table, Tabs } from "antd";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import AppBreadcrumb from "../../components/AppBreadcrumb";
import { departments, positions } from "../../data/mockData";
import { useHrStore } from "../../store/hrStore";

const salaryHistoryColumns = [
  { title: "Status", dataIndex: "status" },
  { title: "Salary Grade", dataIndex: "salaryGrade" },
  { title: "Basic Rate", dataIndex: "basicRate" },
  { title: "Effective Date", dataIndex: "effectiveDate" },
  { title: "Remarks", dataIndex: "remarks" },
];

const benefitsColumns = [
  { title: "Date", dataIndex: "date" },
  { title: "Status", dataIndex: "status" },
  { title: "Type", dataIndex: "type" },
  { title: "Exclude from Payroll", dataIndex: "exclude" },
  { title: "Amount", dataIndex: "amount" },
  { title: "Frequency", dataIndex: "frequency" },
  { title: "Remarks", dataIndex: "remarks" },
];

export default function EmployeesNewPage() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const addEmployee = useHrStore((state) => state.addEmployee);

  return (
    <div className="space-y-3 px-0.5 py-0">
      <div className="flex items-center">
        <AppBreadcrumb parent="Employees" current="Info" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
          <div className="border-t-2 border-t-sky-500 px-4 py-3">
            <h2 className="mb-0 text-[18px] font-normal text-slate-900">Employees</h2>
          </div>

          <div className="border-b border-slate-200 px-4 py-4">
            <h3 className="mb-3 text-[18px] font-normal text-slate-700">Basic Info</h3>

            <Form
              form={form}
              layout="vertical"
              initialValues={{
                gender: "Male",
                employeeStatus: "Active",
                department: departments[0],
                currentPosition: positions[0],
                employmentStatus: "Active",
              }}
              onFinish={(values) => {
                const name = [values.firstName, values.middleName, values.lastName].filter(Boolean).join(" ");
                addEmployee({
                  name: name || values.firstName || "New Employee",
                  email: values.email,
                  department: values.department,
                  position: values.currentPosition,
                  status: values.employeeStatus === "Inactive" ? "Inactive" : "Active",
                  phone: values.contactNo,
                  joinedAt: values.dateHired ? values.dateHired.format("YYYY-MM-DD") : dayjs().format("YYYY-MM-DD"),
                  address: values.presentStreet || "",
                });

                message.success("Employee created");
                navigate("/employees");
              }}
            >
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="employeeCode" label="Employee ID *" rules={[{ required: true, message: "Employee ID is required" }]}>
                  <Input placeholder="Employee ID" />
                </Form.Item>
                <div className="flex items-center justify-end gap-2">
                  <Button className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white" onClick={() => navigate("/employees")}>Back</Button>
                  <Button className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white" onClick={() => message.info("Already creating a new employee")}>Add New</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="firstName" label="First Name *" rules={[{ required: true, message: "Required" }]}>
                  <Input placeholder="First Name" />
                </Form.Item>
                <Form.Item name="age" label="Age">
                  <Input placeholder="Age" />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="middleName" label="Middle Name">
                  <Input placeholder="Middle Name" />
                </Form.Item>
                <Form.Item name="contactNo" label="Contact No.">
                  <Input placeholder="Contact Number" />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="lastName" label="Last Name *" rules={[{ required: true, message: "Required" }]}>
                  <Input placeholder="Last Name" />
                </Form.Item>
                <Form.Item name="gender" label="Gender">
                  <Select options={[{ value: "Male", label: "Male" }, { value: "Female", label: "Female" }]} />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <Form.Item name="suffix" label="Suffix">
                  <Input placeholder="Suffix" />
                </Form.Item>
                <Form.Item name="birthdate" label="Birthdate *">
                  <DatePicker className="w-full" />
                </Form.Item>
              </div>

              <Form.Item name="email" label="Email Address" rules={[{ required: true, type: "email", message: "Valid email required" }]}>
                <Input placeholder="Email Address" />
              </Form.Item>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
                <Button htmlType="submit" className="!rounded-sm !border-0 !bg-sky-600 !text-white hover:!bg-sky-700 hover:!text-white">Save</Button>
                <Button danger className="!rounded-sm" onClick={() => navigate("/employees")}>Cancel</Button>
              </div>
            </Form>
          </div>

          <div className="px-4 py-4">
            <Tabs
              defaultActiveKey="employment"
              items={[
                {
                  key: "employment",
                  label: "Employment Info",
                  children: (
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                      <Form form={form} layout="vertical">
                        <Form.Item name="dateHired" label="Date Hired *">
                          <DatePicker className="w-full" />
                        </Form.Item>
                        <Form.Item name="employeeStatus" label="Employee Status *">
                          <Select options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }, { value: "On Leave", label: "On Leave" }]} />
                        </Form.Item>
                        <Form.Item name="employeeLevel" label="Employee Level *">
                          <Select options={[{ value: "Junior", label: "Junior" }, { value: "Mid", label: "Mid" }, { value: "Senior", label: "Senior" }]} />
                        </Form.Item>
                      </Form>
                      <Form form={form} layout="vertical">
                        <Form.Item name="regularizationDate" label="Regularization Date">
                          <DatePicker className="w-full" />
                        </Form.Item>
                        <Form.Item name="department" label="Department *">
                          <Select options={departments.map((item) => ({ value: item, label: item }))} />
                        </Form.Item>
                        <Form.Item name="employmentStatus" label="Employment Status">
                          <Select options={[{ value: "Active", label: "Active" }, { value: "Probationary", label: "Probationary" }]} />
                        </Form.Item>
                      </Form>
                      <Form form={form} layout="vertical">
                        <Form.Item name="dateSeparated" label="Date Separated">
                          <DatePicker className="w-full" />
                        </Form.Item>
                        <Form.Item name="currentPosition" label="Current Position">
                          <Select options={positions.map((item) => ({ value: item, label: item }))} />
                        </Form.Item>
                      </Form>
                    </div>
                  ),
                },
                { key: "payroll", label: "Payroll Info", children: <p className="mb-0 text-sm text-slate-500">Payroll fields can be configured after employee creation.</p> },
                { key: "schedule", label: "Schedule Info", children: <p className="mb-0 text-sm text-slate-500">Assign schedule templates after saving this profile.</p> },
                { key: "leave", label: "Leave Info", children: <p className="mb-0 text-sm text-slate-500">Leave balances and accrual settings are available in Leave modules.</p> },
                { key: "biometric", label: "Biometric Info", children: <p className="mb-0 text-sm text-slate-500">Biometric details can be synced once device ID is assigned.</p> },
              ]}
            />
          </div>
        </section>

        <section className="space-y-4">
          <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
            <div className="border-t-2 border-t-sky-500 px-4 py-3">
              <Tabs
                defaultActiveKey="salary-history"
                items={[
                  { key: "salary-history", label: "Salary History" },
                  { key: "position-history", label: "Position History" },
                  { key: "office-history", label: "Office History" },
                  { key: "department-history", label: "Department History" },
                ]}
              />
            </div>
            <div className="px-4 pb-4">
              <div className="mb-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_160px_160px_minmax(0,1fr)_auto]">
                <Select placeholder="Salary Grade" />
                <Input placeholder="Rate" />
                <DatePicker className="w-full" placeholder="Effective Date" />
                <Input placeholder="Remarks" />
                <Button className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">Add</Button>
              </div>
              <Table rowKey="status" size="small" dataSource={[]} columns={salaryHistoryColumns} pagination={false} locale={{ emptyText: "No data available in table" }} />
            </div>
          </section>

          <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
            <div className="border-t-2 border-t-sky-500 px-4 py-3">
              <Tabs
                defaultActiveKey="identification"
                items={[
                  {
                    key: "identification",
                    label: "Identification",
                    children: (
                      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                        <Input placeholder="ATM Account No." />
                        <Input placeholder="Tax Identification Number" />
                        <Input placeholder="SSS Number" />
                        <Input placeholder="PhilHealth Number" />
                        <Input placeholder="Pag-Ibig Number" />
                        <Input placeholder="Coop Id." />
                      </div>
                    ),
                  },
                  { key: "education", label: "Education / Skills", children: <p className="mb-0 text-sm text-slate-500">Education and skills records can be added after profile save.</p> },
                  { key: "dependents", label: "Dependents", children: <p className="mb-0 text-sm text-slate-500">No dependents added yet.</p> },
                  { key: "other", label: "Other Info", children: <p className="mb-0 text-sm text-slate-500">Other employee details can be maintained later.</p> },
                  { key: "contacts", label: "Contacts", children: <p className="mb-0 text-sm text-slate-500">No emergency contacts yet.</p> },
                  { key: "files", label: "201 Files", children: <p className="mb-0 text-sm text-slate-500">201 files upload is available post-save.</p> },
                ]}
              />
            </div>
          </section>

          <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
            <div className="border-t-2 border-t-sky-500 px-4 py-3">
              <Tabs
                defaultActiveKey="present"
                items={[
                  {
                    key: "present",
                    label: "Present Address",
                    children: (
                      <div className="grid grid-cols-1 gap-3">
                        <Input name="presentStreet" placeholder="Street Address" />
                        <Input placeholder="Barangay Address" />
                        <Input placeholder="City Address" />
                        <Input placeholder="Provincial Address" />
                      </div>
                    ),
                  },
                  { key: "provincial", label: "Provincial Address", children: <Input placeholder="Provincial Address" /> },
                  { key: "birth", label: "Birth Place", children: <Input placeholder="Birth Place" /> },
                ]}
              />
            </div>
          </section>

          <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
            <div className="border-t-2 border-t-sky-500 px-4 py-3">
              <h3 className="mb-0 text-sm font-semibold text-slate-700">Remarks</h3>
            </div>
            <div className="px-4 pb-4">
              <Input.TextArea rows={3} placeholder="Type remarks here..." />
            </div>
          </section>
        </section>
      </div>

      <section className="rounded-sm border border-slate-200 bg-white shadow-sm">
        <div className="border-t-2 border-t-sky-500 px-4 py-3">
          <Tabs
            defaultActiveKey="benefits"
            items={[
              { key: "benefits", label: "Benefits" },
              { key: "deductions", label: "Deductions" },
              { key: "pledges", label: "Pledges" },
              { key: "disciplinary", label: "Disciplinary Actions" },
              { key: "medical", label: "Medical History" },
              { key: "appraisal", label: "Appraisal" },
              { key: "payslips", label: "Pay Slips" },
              { key: "attendance", label: "Attendance" },
            ]}
          />
        </div>
        <div className="px-4 pb-4">
          <div className="mb-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_260px_260px_minmax(0,1fr)_auto]">
            <Select placeholder="Item" />
            <Input placeholder="Amount" />
            <Select placeholder="1st Payroll" />
            <Input placeholder="Remarks" />
            <Button className="!rounded-sm !border-0 !bg-emerald-600 !text-white hover:!bg-emerald-700 hover:!text-white">Add</Button>
          </div>
          <Table rowKey="date" size="small" dataSource={[]} columns={benefitsColumns} pagination={{ pageSize: 10, position: ["bottomRight"] }} locale={{ emptyText: "No data available in table" }} />
        </div>
      </section>
    </div>
  );
}
