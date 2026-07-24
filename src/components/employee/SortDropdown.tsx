import type { SortKey } from "../../types/employee";
import "./Toolbar.css";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "name-asc", label: "Name (A-Z)" },
  { value: "name-desc", label: "Name (Z-A)" },
  { value: "age-asc", label: "Age (youngest first)" },
  { value: "age-desc", label: "Age (oldest first)" },
  { value: "department-asc", label: "Department (A-Z)" },
  { value: "company-asc", label: "Company (A-Z)" },
];

interface SortDropdownProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="toolbar-field">
      <label htmlFor="sort-dropdown" className="visually-hidden">
        Sort employees
      </label>
      <select
        id="sort-dropdown"
        className="toolbar-select"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
