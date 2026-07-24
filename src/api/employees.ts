import type {
  Employee,
  EmployeeStatus,
  RawDummyUsersResponse,
} from "../types/employee";

const BASE_URL = "https://dummyjson.com";
const TARGET_EMPLOYEE_COUNT = 500;

function deriveStatus(id: number): EmployeeStatus {
  if (id % 11 === 0) return "Inactive";
  if (id % 5 === 0) return "On Leave";
  return "Active";
}

function toEmployee(
  raw: RawDummyUsersResponse["users"][number],
  id: number,
): Employee {
  return {
    id,
    firstName: raw.firstName,
    lastName: raw.lastName,
    fullName: `${raw.firstName} ${raw.lastName}`,
    age: raw.age,
    gender: raw.gender,
    email: raw.email,
    phone: raw.phone,
    image: raw.image,
    department: raw.company.department,
    companyName: raw.company.name,
    title: raw.company.title,
    status: deriveStatus(id),
    city: raw.address.city,
    country: raw.address.country,
  };
}

/**
 * Loads the base employee roster from the public API and duplicates it
 * (with re-numbered ids) to reach a demo-sized dataset of ~500 employees.
 */
export async function fetchEmployees(): Promise<Employee[]> {
  console.log("API request: GET /users?limit=0");
  const response = await fetch(`${BASE_URL}/users?limit=0`);
  if (!response.ok) {
    throw new Error(`Failed to load employees: ${response.status}`);
  }
  const data: RawDummyUsersResponse = await response.json();
  const baseUsers = data.users;

  const employees: Employee[] = [];
  let nextId = 1;
  while (employees.length < TARGET_EMPLOYEE_COUNT) {
    for (const raw of baseUsers) {
      if (employees.length >= TARGET_EMPLOYEE_COUNT) break;
      employees.push(toEmployee(raw, nextId));
      nextId += 1;
    }
  }
  return employees;
}

export interface SearchSuggestion {
  id: number;
  fullName: string;
  department: string;
}

/**
 * Hits the live search endpoint directly -- intentionally called once per
 * keystroke from the Employees page (no debounce) so the Network tab shows
 * a request burst while typing.
 */
export async function searchEmployeesRemote(
  query: string,
  signal: AbortSignal,
): Promise<SearchSuggestion[]> {
  console.log(`API request: GET /users/search?q=${query}`);
  const response = await fetch(
    `${BASE_URL}/users/search?q=${encodeURIComponent(query)}`,
    { signal },
  );
  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }
  const data: RawDummyUsersResponse = await response.json();
  return data.users.slice(0, 8).map((raw) => ({
    id: raw.id,
    fullName: `${raw.firstName} ${raw.lastName}`,
    department: raw.company.department,
  }));
}
