import type { Metadata } from "next";
import AppointoHealthPage from "./AppointoHealthPage";


export const metadata: Metadata = {
  title: "Appointo Health | Case study",
  description:
    "An online doctor appointment platform with admin, hospital and patient dashboards and Razorpay payments. Designed in Figma and built with Next.js and Supabase.",
};

export default function Page() {
  return( <AppointoHealthPage />);
}
