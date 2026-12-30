import type { Metadata } from "next";
import FireLab from "@/features/fire/FireLab";

export const metadata: Metadata = {
  title: "Lesson 00.01 activity | TDSA",
};

export default function Lesson0001SimulationPage() {
  return (
    <FireLab
      returnTo="/courses/bms/lessons/00-01"
      returnLabel="← Return to Lesson 00.01"
    />
  );
}
