import { DashboardLayout } from '@/layouts/DashboardLayout';
import { PerformanceTrendChart, QuizDistributionChart, CourseCompletionChart, EngagementPieChart } from '@/components/charts/AnalyticsCharts';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground text-sm">Platform-wide performance insights</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <PerformanceTrendChart />
          <QuizDistributionChart />
          <CourseCompletionChart />
          <EngagementPieChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
