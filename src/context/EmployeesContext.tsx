import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Employee } from "../types/employee";
import { fetchEmployees } from "../api/employees";

interface EmployeesContextValue {
  employees: Employee[];
  loading: boolean;
  error: string | null;
}

const EmployeesContext = createContext<EmployeesContextValue | null>(null);

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await fetchEmployees();
        if (!cancelled) {
          setEmployees(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load employees");
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <EmployeesContext.Provider value={{ employees, loading, error }}>
      {children}
    </EmployeesContext.Provider>
  );
}

export function useEmployeesContext(): EmployeesContextValue {
  const ctx = useContext(EmployeesContext);
  if (!ctx) {
    throw new Error("useEmployeesContext must be used within an EmployeesProvider");
  }
  return ctx;
}
