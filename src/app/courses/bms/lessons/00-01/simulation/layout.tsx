import { FireSessionProvider } from "@/features/fire/session";

export default function Lesson0001SimulationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FireSessionProvider>{children}</FireSessionProvider>;
}
