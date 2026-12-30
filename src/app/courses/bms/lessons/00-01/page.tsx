import type { Metadata } from "next";
import Lesson0001 from "@/features/lms/Lesson0001";

export const metadata: Metadata = {
  title: "Lesson 00.01 · What is a BMS? | TDSA",
  description: "A formative BMS lesson with a 3D or text-based event activity.",
};

export default function Lesson0001Page() {
  return <Lesson0001 />;
}
