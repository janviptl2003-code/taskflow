import { AuthedShell } from "@/components/authed-shell";
import { StatsView } from "@/components/stats-view";

export default function StatsPage() {
  return (
    <AuthedShell>
      <StatsView />
    </AuthedShell>
  );
}