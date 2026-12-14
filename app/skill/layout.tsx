

import ServiceNav from "./components/ServiceNav";

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceNav />
      <div className="pt-28">{children}</div>
    </>
  );
}