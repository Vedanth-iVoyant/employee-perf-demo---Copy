import type { EmployeeStatus } from "../../types/employee";
import "./StatusBadge.css";

const STATUS_CLASS: Record<EmployeeStatus, string> = {
  Active: "status-badge-active",
  "On Leave": "status-badge-leave",
  Inactive: "status-badge-inactive",
};

export function StatusBadge({ status }: { status: EmployeeStatus }) {
  return <span className={`status-badge ${STATUS_CLASS[status]}`}>{status}</span>;
}
