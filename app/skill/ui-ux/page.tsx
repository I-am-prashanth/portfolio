import type { Metadata } from "next";
import Uipage from "./components/Uipage";




export const metadata: Metadata = {
  title: "Full Stack Development | Pathigari Prashanth Kumar",
  description:
    "Full-scale applications, custom websites and website modifications, built end to end.",
};

export default function Page() {
  return <Uipage />;
}
