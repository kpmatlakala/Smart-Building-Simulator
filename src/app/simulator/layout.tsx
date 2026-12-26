import { FireSessionProvider } from "@/features/fire/session";
export default function SimulatorLayout({children}:{children:React.ReactNode}){return <FireSessionProvider>{children}</FireSessionProvider>;}
