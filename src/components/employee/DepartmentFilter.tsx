import "./Toolbar.css";

interface DepartmentFilterProps {
  departments: string[];
  value: string;
  onChange: (value: string) => void;
}

export function DepartmentFilter({ departments, value, onChange }: DepartmentFilterProps) {
  return (
    <div className="toolbar-field">
      <label htmlFor="department-filter" className="visually-hidden">
        Filter by department
      </label>
      <select
        id="department-filter"
        className="toolbar-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="All">All departments</option>
        {departments.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
    </div>
  );
}
