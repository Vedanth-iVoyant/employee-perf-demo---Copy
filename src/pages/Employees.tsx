import { useState } from "react";
import { useEmployeesContext } from "../context/EmployeesContext";
import { filterEmployees, sortEmployees } from "../utils/compute";
import type { Employee, SortKey } from "../types/employee";
import { EmployeeCard } from "../components/employee/EmployeeCard";
import { SearchBar } from "../components/employee/SearchBar";
import { DepartmentFilter } from "../components/employee/DepartmentFilter";
import { SortDropdown } from "../components/employee/SortDropdown";
import { EmployeeModal } from "../components/employee/EmployeeModal";
import "./Employees.css";

export function Employees() {
  console.log("Employees page render");
  const { employees, loading, error } = useEmployeesContext();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("name-asc");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [modalState, setModalState] = useState<{ employee: Employee; mode: "view" | "edit" } | null>(
    null,
  );
  const [roster, setRoster] = useState<Employee[] | null>(null);

  const activeRoster = roster ?? employees;

  // No useMemo anywhere in this chain: filtering, sorting, and the
  // department list are all rebuilt on every render (every keystroke,
  // every scroll tick from the layout's scroll listener, etc).
  const filtered = filterEmployees(activeRoster, search, department);
  const sorted = sortEmployees(filtered, sortKey);
  const departments = Array.from(new Set(employees.map((employee) => employee.department))).sort();

  function handleToggleFavorite(employeeId: number) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(employeeId)) {
        next.delete(employeeId);
      } else {
        next.add(employeeId);
      }
      return next;
    });
  }

  function handleSaveEmployee(updated: Employee) {
    setRoster((prev) => {
      const base = prev ?? employees;
      return base.map((employee) => (employee.id === updated.id ? updated : employee));
    });
    setModalState(null);
  }

  if (loading) return <p className="page-status">Loading employees...</p>;
  if (error) return <p className="page-status page-status-error">{error}</p>;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Employees</h1>
        <p className="page-subtitle">{sorted.length} of {activeRoster.length} employees shown</p>
      </header>

      <div className="toolbar panel">
        <SearchBar id="employee-search" label="Search employees..." value={search} onChange={setSearch} />
        <DepartmentFilter departments={departments} value={department} onChange={setDepartment} />
        <SortDropdown value={sortKey} onChange={setSortKey} />
      </div>

      <div className="employee-grid">
        {sorted.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            isFavorite={favorites.has(employee.id)}
            onView={(emp) => setModalState({ employee: emp, mode: "view" })}
            onEdit={(emp) => setModalState({ employee: emp, mode: "edit" })}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
        {sorted.length === 0 ? <p className="page-status">No employees match your filters.</p> : null}
      </div>

      {modalState ? (
        <EmployeeModal
          employee={modalState.employee}
          mode={modalState.mode}
          onClose={() => setModalState(null)}
          onSave={handleSaveEmployee}
        />
      ) : null}
    </div>
  );
}
