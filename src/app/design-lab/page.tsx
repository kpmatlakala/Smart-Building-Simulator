import type { Metadata } from "next";
import DesignLab from "@/features/design-lab/DesignLab";

export const metadata: Metadata = {
  title: "TDSA | Learning + Building Studio concept",
  description: "An interactive design study for the proposed TDSA BMS learning platform.",
};

export default function DesignLabPage() {
  return <DesignLab />;
}
