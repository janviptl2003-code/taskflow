import { AuthedShell } from "@/components/authed-shell";
import { CalendarView } from "@/components/calendar-view";

export default function CalendarPage() {
  return (
    <AuthedShell>
      <CalendarView />
    </AuthedShell>
  );
}