import { useState } from "react";
import { Link } from "react-router-dom";
import { useEmployeesContext } from "../context/EmployeesContext";
import { calculateStatistics } from "../utils/compute";
import { StatCard } from "../components/common/StatCard";
import { Avatar } from "../components/common/Avatar";
import { StatusBadge } from "../components/common/StatusBadge";
import { MiniDepartmentChart } from "../components/charts/MiniDepartmentChart";
import { MiniStatusChart } from "../components/charts/MiniStatusChart";
import "./Dashboard.css";

export function Dashboard() {
  console.log("Dashboard render");
  const { employees, loading, error } = useEmployeesContext();
  const [search, setSearch] = useState("");

  // No useMemo: statistics and the filtered "recent employees" list are
  // recalculated from scratch on every render (e.g. every keystroke).
  const statistics = calculateStatistics(employees);

  const normalizedSearch = search.trim().toLowerCase();
  const filtered =
    normalizedSearch.length === 0
      ? employees
      : employees.filter((employee) => employee.fullName.toLowerCase().includes(normalizedSearch));
  const recentEmployees = filtered.slice(0, 6);

  if (loading) return <p className="page-status">Loading employees...</p>;
  if (error) return <p className="page-status page-status-error">{error}</p>;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p className="page-subtitle">Live snapshot of the employee roster.</p>
      </header>

      <div className="stat-grid">
        <StatCard label="Employees" value={statistics.totalCount} />
        <StatCard label="Departments" value={statistics.departmentCount} />
        <StatCard label="Average age" value={statistics.averageAge} hint="years" />
        <StatCard
          label="Active"
          value={statistics.statusBreakdown.find((s) => s.status === "Active")?.count ?? 0}
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <h2>Recent employees</h2>
          <label htmlFor="dashboard-search" className="visually-hidden">
            Search employees
          </label>
          <input
            id="dashboard-search"
            type="search"
            className="dashboard-search"
            placeholder="Search by name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <ul className="recent-list">
            {recentEmployees.map((employee) => (
              <li key={employee.id} className="recent-list-item">
                <Avatar name={employee.fullName} imageUrl={employee.image} />
                <div className="recent-list-info">
                  <p className="recent-list-name">{employee.fullName}</p>
                  <p className="recent-list-meta">{employee.department}</p>
                </div>
                <StatusBadge status={employee.status} />
              </li>
            ))}
            {recentEmployees.length === 0 ? <li className="recent-list-empty">No matches found.</li> : null}
          </ul>
          <Link to="/employees" className="panel-link">
            View all employees →
          </Link>
        </section>

        <section className="panel">
          <h2>Employees by department</h2>
          <MiniDepartmentChart data={statistics.departmentBreakdown} />
        </section>

        <section className="panel">
          <h2>Status breakdown</h2>
          <MiniStatusChart data={statistics.statusBreakdown} />
        </section>
      </div>
    </div>
  );
}
