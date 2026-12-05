import type { Metadata } from "next";
import CalculatorsPage, { metadata as calculatorsMetadata } from "@/app/calculators/page";

export const metadata: Metadata = {
  ...calculatorsMetadata,
  robots: {
    index: false,
    follow: true,
  },
};

export default CalculatorsPage;
