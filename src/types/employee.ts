export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  image: string;
  department: string;
  companyName: string;
  title: string;
  status: EmployeeStatus;
  city: string;
  country: string;
}

export type SortKey =
  | "name-asc"
  | "name-desc"
  | "age-asc"
  | "age-desc"
  | "department-asc"
  | "company-asc";

export interface EmployeeStatistics {
  totalCount: number;
  departmentCount: number;
  averageAge: number;
  departmentBreakdown: { department: string; count: number }[];
  statusBreakdown: { status: EmployeeStatus; count: number }[];
}

interface RawDummyUser {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  image: string;
  address: { city: string; country: string };
  company: { department: string; name: string; title: string };
}

export interface RawDummyUsersResponse {
  users: RawDummyUser[];
  total: number;
  skip: number;
  limit: number;
}
