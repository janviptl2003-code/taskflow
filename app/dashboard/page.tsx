import { AuthedShell } from "@/components/authed-shell";
import { TaskBoard } from "@/components/task-board";

export default function DashboardPage() {
  return (
    <AuthedShell>
      <TaskBoard />
    </AuthedShell>
  );
}