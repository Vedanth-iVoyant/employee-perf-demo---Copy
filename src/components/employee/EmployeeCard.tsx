import type { Employee } from "../../types/employee";
import { Avatar } from "../common/Avatar";
import { StatusBadge } from "../common/StatusBadge";
import "./EmployeeCard.css";

interface EmployeeCardProps {
  employee: Employee;
  isFavorite: boolean;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onToggleFavorite: (employeeId: number) => void;
}

export function EmployeeCard({
  employee,
  isFavorite,
  onView,
  onEdit,
  onToggleFavorite,
}: EmployeeCardProps) {
  // No React.memo: this logs (and fully re-renders) for every one of the
  // ~500 cards whenever the Employees page re-renders for any reason.
  console.log(`EmployeeCard render: ${employee.fullName}`);

  return (
    <article className="employee-card">
      <div className="employee-card-header">
        <Avatar name={employee.fullName} imageUrl={employee.image} />
        <div className="employee-card-heading">
          <h3 className="employee-card-name">{employee.fullName}</h3>
          <p className="employee-card-email">{employee.email}</p>
        </div>
        <button
          type="button"
          className={`favorite-button${isFavorite ? " favorite-button-active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Unfavorite ${employee.fullName}` : `Favorite ${employee.fullName}`}
          onClick={() => onToggleFavorite(employee.id)}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <dl className="employee-card-details">
        <div>
          <dt>Department</dt>
          <dd>{employee.department}</dd>
        </div>
        <div>
          <dt>Age</dt>
          <dd>{employee.age}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{employee.companyName}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <StatusBadge status={employee.status} />
          </dd>
        </div>
      </dl>

      <div className="employee-card-actions">
        <button type="button" className="btn btn-secondary" onClick={() => onView(employee)}>
          View
        </button>
        <button type="button" className="btn btn-primary" onClick={() => onEdit(employee)}>
          Edit
        </button>
      </div>
    </article>
  );
}
