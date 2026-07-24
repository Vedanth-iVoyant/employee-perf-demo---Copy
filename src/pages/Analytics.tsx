import { useEmployeesContext } from "../context/EmployeesContext";
import {
  calculateAgeDistribution,
  calculateHeadcountTrend,
  calculatePerformancePoints,
  calculateStatistics,
} from "../utils/compute";
import { DepartmentBreakdownChart } from "../components/charts/DepartmentBreakdownChart";
import { AgeDistributionChart } from "../components/charts/AgeDistributionChart";
import { PerformanceScatterChart } from "../components/charts/PerformanceScatterChart";
import { HeadcountTrendChart } from "../components/charts/HeadcountTrendChart";
import { MiniStatusChart } from "../components/charts/MiniStatusChart";
import "./Analytics.css";

export function Analytics() {
  console.log("Analytics render");
  const { employees, loading, error } = useEmployeesContext();

  // Every dataset below is rebuilt from the full ~500-row roster on every
  // render -- none of it is memoized, and this page is imported eagerly
  // (not React.lazy) so it ships in the initial bundle.
  const statistics = calculateStatistics(employees);
  const ageDistribution = calculateAgeDistribution(employees);
  const performancePoints = calculatePerformancePoints(employees);
  const headcountTrend = calculateHeadcountTrend(employees);

  if (loading) return <p className="page-status">Loading analytics...</p>;
  if (error) return <p className="page-status page-status-error">{error}</p>;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Analytics</h1>
        <p className="page-subtitle">Deep-dive charts across the full employee roster.</p>
      </header>

      <div className="analytics-grid">
        <section className="panel">
          <h2>Headcount by department</h2>
          <DepartmentBreakdownChart data={statistics.departmentBreakdown} />
        </section>

        <section className="panel">
          <h2>Age distribution</h2>
          <AgeDistributionChart data={ageDistribution} />
        </section>

        <section className="panel">
          <h2>Performance vs. age ({performancePoints.length} employees)</h2>
          <PerformanceScatterChart data={performancePoints} />
        </section>

        <section className="panel">
          <h2>Simulated headcount trend</h2>
          <HeadcountTrendChart data={headcountTrend} />
        </section>

        <section className="panel">
          <h2>Status breakdown</h2>
          <MiniStatusChart data={statistics.statusBreakdown} />
        </section>
      </div>
    </div>
  );
}
