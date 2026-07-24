import type { Employee, EmployeeStatistics, SortKey } from "../types/employee";

/**
 * Simulates "real" per-record validation work (e.g. checksum / scoring).
 * Deliberately unoptimized: called fresh on every render with no
 * memoization anywhere up the call chain.
 */
export function busyWork(seed: number, iterations: number): number {
  let acc = seed;
  for (let i = 0; i < iterations; i++) {
    acc += Math.sqrt(i + 1) * Math.sin(acc);
  }
  return acc;
}

export function filterEmployees(
  employees: Employee[],
  searchTerm: string,
  department: string,
): Employee[] {
  console.log(
    `Filtering employees... (search="${searchTerm}", department="${department}", n=${employees.length})`,
  );
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const result: Employee[] = [];
  for (const employee of employees) {
    // Intentionally expensive per-record scoring pass so filtering shows up
    // clearly in the profiler instead of being a cheap no-op.
    busyWork(employee.id, 400);

    const matchesDepartment = department === "All" || employee.department === department;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      employee.fullName.toLowerCase().includes(normalizedSearch) ||
      employee.email.toLowerCase().includes(normalizedSearch) ||
      employee.department.toLowerCase().includes(normalizedSearch) ||
      employee.companyName.toLowerCase().includes(normalizedSearch);

    if (matchesDepartment && matchesSearch) {
      result.push(employee);
    }
  }
  return result;
}

export function sortEmployees(employees: Employee[], sortKey: SortKey): Employee[] {
  console.log(`Sorting employees... (sortKey="${sortKey}", n=${employees.length})`);

  const copy = [...employees];
  copy.sort((a, b) => {
    // Extra busy work inside the comparator makes the O(n log n) sort
    // noticeably heavier in the flamegraph.
    busyWork(a.id + b.id, 150);

    switch (sortKey) {
      case "name-asc":
        return a.fullName.localeCompare(b.fullName);
      case "name-desc":
        return b.fullName.localeCompare(a.fullName);
      case "age-asc":
        return a.age - b.age;
      case "age-desc":
        return b.age - a.age;
      case "department-asc":
        return a.department.localeCompare(b.department);
      case "company-asc":
        return a.companyName.localeCompare(b.companyName);
      default:
        return 0;
    }
  });
  return copy;
}

export function calculateStatistics(employees: Employee[]): EmployeeStatistics {
  console.log(`Calculating statistics... (n=${employees.length})`);

  // Redundant separate passes over the array (instead of a single reduce)
  // so the cost scales visibly with dataset size.
  const totalCount = employees.length;

  const departmentCounts = new Map<string, number>();
  for (const employee of employees) {
    departmentCounts.set(
      employee.department,
      (departmentCounts.get(employee.department) ?? 0) + 1,
    );
  }

  const statusCounts = new Map<string, number>();
  for (const employee of employees) {
    statusCounts.set(employee.status, (statusCounts.get(employee.status) ?? 0) + 1);
  }

  let ageSum = 0;
  for (const employee of employees) {
    ageSum += employee.age;
  }
  const averageAge = totalCount === 0 ? 0 : Math.round((ageSum / totalCount) * 10) / 10;

  const departmentBreakdown = Array.from(departmentCounts.entries()).map(
    ([department, count]) => ({ department, count }),
  );
  const statusBreakdown = Array.from(statusCounts.entries()).map(([status, count]) => ({
    status: status as Employee["status"],
    count,
  }));

  return {
    totalCount,
    departmentCount: departmentCounts.size,
    averageAge,
    departmentBreakdown,
    statusBreakdown,
  };
}

/**
 * Deterministic "avatar accent" hash. Recomputed on every EmployeeCard
 * render (never memoized) to make each card individually expensive.
 */
export function computeAvatarHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 360;
  }
  // Extra churn to give each card render a measurable cost in the profiler.
  hash = Math.round(busyWork(hash, 600)) % 360;
  return hash < 0 ? hash + 360 : hash;
}

export interface AgeBucket {
  range: string;
  count: number;
}

const AGE_BUCKETS: [number, number][] = [
  [18, 24],
  [25, 31],
  [32, 38],
  [39, 45],
  [46, 52],
  [53, 60],
];

/**
 * O(employees * buckets) on purpose -- every chart on the Analytics page
 * re-derives its dataset from scratch on every render.
 */
export function calculateAgeDistribution(employees: Employee[]): AgeBucket[] {
  console.log(`Calculating age distribution... (n=${employees.length})`);
  return AGE_BUCKETS.map(([min, max]) => {
    let count = 0;
    for (const employee of employees) {
      busyWork(employee.id, 80);
      if (employee.age >= min && employee.age <= max) count += 1;
    }
    return { range: `${min}-${max}`, count };
  });
}

export interface PerformancePoint {
  id: number;
  age: number;
  performanceScore: number;
  department: string;
}

/**
 * Derives a synthetic per-employee performance score for the scatter chart.
 * Every point is recomputed on every render (no memoization).
 */
export function calculatePerformancePoints(employees: Employee[]): PerformancePoint[] {
  console.log(`Calculating performance scores... (n=${employees.length})`);
  return employees.map((employee) => {
    const score = busyWork(employee.id * 7 + employee.age, 300);
    const normalized = Math.abs(Math.sin(score)) * 100;
    return {
      id: employee.id,
      age: employee.age,
      performanceScore: Math.round(normalized * 10) / 10,
      department: employee.department,
    };
  });
}

export interface MonthlyHeadcount {
  month: string;
  headcount: number;
}

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Simulated 12-month headcount trend derived from the current roster so the
 * line chart has a nontrivial dataset without a second network call.
 */
export function calculateHeadcountTrend(employees: Employee[]): MonthlyHeadcount[] {
  console.log(`Calculating headcount trend... (n=${employees.length})`);
  return MONTH_LABELS.map((month, index) => {
    let count = 0;
    for (const employee of employees) {
      busyWork(employee.id + index, 40);
      if (employee.id % 12 <= index) count += 1;
    }
    return { month, headcount: count };
  });
}

export interface ReportRow {
  id: number;
  fullName: string;
  department: string;
  title: string;
  age: number;
  status: Employee["status"];
  reportScore: number;
  note: string;
}

/**
 * Simulates a "generate report" step: round-trips the roster through
 * JSON.stringify/parse a few times (as if re-parsing a large payload) and
 * derives a per-row score with a busy-work pass. Runs fresh on every render.
 */
export function generateReportRows(employees: Employee[]): ReportRow[] {
  console.log(`Parsing report payload... (n=${employees.length})`);

  let payload = employees;
  for (let pass = 0; pass < 3; pass++) {
    payload = JSON.parse(JSON.stringify(payload)) as Employee[];
  }

  console.log(`Running report calculations... (n=${payload.length})`);
  return payload.map((employee) => {
    const score = busyWork(employee.id * 3 + employee.age, 250);
    const reportScore = Math.round(Math.abs(Math.cos(score)) * 1000) / 10;
    const note =
      reportScore > 75
        ? "Exceeds expectations"
        : reportScore > 45
          ? "Meets expectations"
          : "Needs improvement";
    return {
      id: employee.id,
      fullName: employee.fullName,
      department: employee.department,
      title: employee.title,
      age: employee.age,
      status: employee.status,
      reportScore,
      note,
    };
  });
}

export interface DepartmentSubtotal {
  department: string;
  headcount: number;
  averageScore: number;
}

export function calculateDepartmentSubtotals(rows: ReportRow[]): DepartmentSubtotal[] {
  console.log(`Calculating department subtotals... (n=${rows.length})`);
  const groups = new Map<string, ReportRow[]>();
  for (const row of rows) {
    const list = groups.get(row.department) ?? [];
    list.push(row);
    groups.set(row.department, list);
  }

  return Array.from(groups.entries()).map(([department, groupRows]) => {
    let total = 0;
    for (const row of groupRows) {
      total += row.reportScore;
    }
    return {
      department,
      headcount: groupRows.length,
      averageScore: Math.round((total / groupRows.length) * 10) / 10,
    };
  });
}
