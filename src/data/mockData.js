import dayjs from "dayjs";

export const departments = ["Engineering", "Human Resources", "Finance", "Marketing", "Operations"];
export const positions = ["Manager", "Specialist", "Coordinator", "Analyst", "Executive"];

export const employeeSeed = [
  {
    id: "emp-001",
    name: "Ava Thompson",
    email: "ava.thompson@brightpath.io",
    department: "Engineering",
    position: "Manager",
    status: "Active",
    phone: "+1 555-102-1190",
    address: "12 Riverstone Ave, Seattle, WA",
    joinedAt: "2023-02-14",
    avatar: "AT"
  },
  {
    id: "emp-002",
    name: "Noah Bennett",
    email: "noah.bennett@brightpath.io",
    department: "Human Resources",
    position: "Specialist",
    status: "Active",
    phone: "+1 555-443-2200",
    address: "7 Glendale St, Austin, TX",
    joinedAt: "2022-09-03",
    avatar: "NB"
  },
  {
    id: "emp-003",
    name: "Sophia Nguyen",
    email: "sophia.nguyen@brightpath.io",
    department: "Finance",
    position: "Analyst",
    status: "On Leave",
    phone: "+1 555-300-8819",
    address: "44 Maple Ridge Rd, Denver, CO",
    joinedAt: "2021-05-26",
    avatar: "SN"
  },
  {
    id: "emp-004",
    name: "Liam Carter",
    email: "liam.carter@brightpath.io",
    department: "Marketing",
    position: "Coordinator",
    status: "Active",
    phone: "+1 555-988-4123",
    address: "88 Belmont Dr, Chicago, IL",
    joinedAt: "2024-01-08",
    avatar: "LC"
  },
  {
    id: "emp-005",
    name: "Emma Davis",
    email: "emma.davis@brightpath.io",
    department: "Operations",
    position: "Executive",
    status: "Inactive",
    phone: "+1 555-125-0001",
    address: "30 Fairview Ln, Phoenix, AZ",
    joinedAt: "2020-07-11",
    avatar: "ED"
  }
];

export const attendanceSeed = [
  {
    id: "att-001",
    employeeId: "emp-001",
    date: dayjs().format("YYYY-MM-DD"),
    timeIn: "08:48",
    timeOut: "17:35"
  },
  {
    id: "att-002",
    employeeId: "emp-002",
    date: dayjs().format("YYYY-MM-DD"),
    timeIn: "09:18",
    timeOut: "18:02"
  },
  {
    id: "att-003",
    employeeId: "emp-003",
    date: dayjs().subtract(1, "day").format("YYYY-MM-DD"),
    timeIn: "08:55",
    timeOut: "17:15"
  },
  {
    id: "att-004",
    employeeId: "emp-004",
    date: dayjs().format("YYYY-MM-DD"),
    timeIn: null,
    timeOut: null
  }
];

export const leaveSeed = [
  {
    id: "leave-001",
    employeeId: "emp-003",
    type: "Vacation",
    startDate: dayjs().add(1, "day").format("YYYY-MM-DD"),
    endDate: dayjs().add(3, "day").format("YYYY-MM-DD"),
    status: "Pending",
    reason: "Family trip"
  },
  {
    id: "leave-002",
    employeeId: "emp-002",
    type: "Sick Leave",
    startDate: dayjs().subtract(4, "day").format("YYYY-MM-DD"),
    endDate: dayjs().subtract(3, "day").format("YYYY-MM-DD"),
    status: "Approved",
    reason: "Medical rest"
  },
  {
    id: "leave-003",
    employeeId: "emp-004",
    type: "Personal Leave",
    startDate: dayjs().add(5, "day").format("YYYY-MM-DD"),
    endDate: dayjs().add(6, "day").format("YYYY-MM-DD"),
    status: "Rejected",
    reason: "Personal errand"
  }
];

export const overtimeSeed = [
  {
    id: "ot-001",
    employeeId: "emp-001",
    date: dayjs().subtract(2, "day").format("YYYY-MM-DD"),
    hours: 2,
    reason: "Month-end payroll review",
    status: "Approved",
    filedAt: dayjs().subtract(3, "day").format("YYYY-MM-DD")
  },
  {
    id: "ot-002",
    employeeId: "emp-001",
    date: dayjs().add(1, "day").format("YYYY-MM-DD"),
    hours: 1.5,
    reason: "Client release support",
    status: "Pending",
    filedAt: dayjs().format("YYYY-MM-DD")
  }
];

export const undertimeSeed = [
  {
    id: "ut-001",
    employeeId: "emp-001",
    date: dayjs().subtract(5, "day").format("YYYY-MM-DD"),
    hours: 2,
    reason: "Medical appointment",
    status: "Approved",
    filedAt: dayjs().subtract(6, "day").format("YYYY-MM-DD")
  }
];

export const travelOrderSeed = [
  {
    id: "to-001",
    employeeId: "emp-001",
    destination: "San Francisco, CA",
    startDate: dayjs().add(7, "day").format("YYYY-MM-DD"),
    endDate: dayjs().add(9, "day").format("YYYY-MM-DD"),
    purpose: "Regional planning workshop",
    status: "Pending",
    filedAt: dayjs().format("YYYY-MM-DD")
  }
];

export const payrollSeed = [
  {
    id: "pay-001",
    employeeId: "emp-001",
    salary: 6800,
    deductions: 620
  },
  {
    id: "pay-002",
    employeeId: "emp-002",
    salary: 5400,
    deductions: 410
  },
  {
    id: "pay-003",
    employeeId: "emp-003",
    salary: 6100,
    deductions: 500
  },
  {
    id: "pay-004",
    employeeId: "emp-004",
    salary: 4900,
    deductions: 350
  }
];
