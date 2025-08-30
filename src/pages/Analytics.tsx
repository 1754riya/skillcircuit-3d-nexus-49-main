import UnifiedAnalytics from "@/components/analytics/UnifiedAnalytics";
import Header from "@/components/layout/Header";

export default function Analytics() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <UnifiedAnalytics />
    </div>
  );
}