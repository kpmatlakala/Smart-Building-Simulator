import type { Metadata } from "next";
import Simulator from "@/features/simulator/Simulator";

export const metadata: Metadata = {
  title: "TDSA BMS Simulator | Orientation",
  description: "Explore a fictional training hall and complete your first BMS orientation.",
};

export default function SimulatorPage() {
  return <Simulator />;
}
