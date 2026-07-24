import { useState } from "react";
import { useEmployeesContext } from "../context/EmployeesContext";
import { calculateDepartmentSubtotals, generateReportRows } from "../utils/compute";
import { StatusBadge } from "../components/common/StatusBadge";
import "./Reports.css";

export function Reports() {
  console.log("Reports render");
  const { employees, loading, error } = useEmployeesContext();
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Regenerated (JSON round-trip + per-row scoring) on every render, then
  // rendered as one big unvirtualized table -- all ~500 rows mount at once.
  const rows = generateReportRows(employees);
  const subtotals = calculateDepartmentSubtotals(rows);
  const departments = Array.from(new Set(rows.map((row) => row.department))).sort();

  const visibleRows =
    departmentFilter === "All" ? rows : rows.filter((row) => row.department === departmentFilter);

  if (loading) return <p className="page-status">Loading report data...</p>;
  if (error) return <p className="page-status page-status-error">{error}</p>;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Reports</h1>
        <p className="page-subtitle">Full performance report across every employee.</p>
      </header>

      <section className="panel">
        <h2>Department subtotals</h2>
        <div className="table-scroll">
          <table className="report-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Headcount</th>
                <th>Average score</th>
              </tr>
            </thead>
            <tbody>
              {subtotals.map((subtotal) => (
                <tr key={subtotal.department}>
                  <td>{subtotal.department}</td>
                  <td>{subtotal.headcount}</td>
                  <td>{subtotal.averageScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <div className="reports-toolbar">
          <h2>Full report ({visibleRows.length} rows)</h2>
          <label htmlFor="report-department" className="visually-hidden">
            Filter report by department
          </label>
          <select
            id="report-department"
            className="toolbar-select"
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
          >
            <option value="All">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
        <div className="table-scroll">
          <table className="report-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Title</th>
                <th>Age</th>
                <th>Status</th>
                <th>Score</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.fullName}</td>
                  <td>{row.department}</td>
                  <td>{row.title}</td>
                  <td>{row.age}</td>
                  <td>
                    <StatusBadge status={row.status} />
                  </td>
                  <td>{row.reportScore}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
