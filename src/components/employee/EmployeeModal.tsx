import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Employee } from "../../types/employee";
import { StatusBadge } from "../common/StatusBadge";
import "./EmployeeModal.css";

interface EmployeeModalProps {
  employee: Employee;
  mode: "view" | "edit";
  onClose: () => void;
  onSave: (employee: Employee) => void;
}

export function EmployeeModal({ employee, mode, onClose, onSave }: EmployeeModalProps) {
  const [draft, setDraft] = useState(employee);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    setDraft(employee);
  }, [employee]);

  useEffect(() => {
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSave(draft);
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
        tabIndex={-1}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id={titleId}>{mode === "view" ? "Employee details" : "Edit employee"}</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
            ×
          </button>
        </div>

        {mode === "view" ? (
          <dl className="modal-details">
            <div>
              <dt>Name</dt>
              <dd>{employee.fullName}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{employee.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{employee.phone}</dd>
            </div>
            <div>
              <dt>Department</dt>
              <dd>{employee.department}</dd>
            </div>
            <div>
              <dt>Title</dt>
              <dd>{employee.title}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{employee.companyName}</dd>
            </div>
            <div>
              <dt>Age</dt>
              <dd>{employee.age}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                {employee.city}, {employee.country}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <StatusBadge status={employee.status} />
              </dd>
            </div>
          </dl>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            <label htmlFor={`${titleId}-title`}>Title</label>
            <input
              id={`${titleId}-title`}
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            />

            <label htmlFor={`${titleId}-department`}>Department</label>
            <input
              id={`${titleId}-department`}
              value={draft.department}
              onChange={(event) => setDraft({ ...draft, department: event.target.value })}
            />

            <label htmlFor={`${titleId}-status`}>Status</label>
            <select
              id={`${titleId}-status`}
              value={draft.status}
              onChange={(event) =>
                setDraft({ ...draft, status: event.target.value as Employee["status"] })
              }
            >
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="modal-form-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
