import type { Metadata } from "next";
import FullStackPage from "./components/services/FullStackPage";


export const metadata: Metadata = {
  title: "Full Stack Development | Pathigari Prashanth Kumar",
  description:
    "Full-scale applications, custom websites and website modifications, built end to end.",
};

export default function Page() {
  return <FullStackPage />;
}
