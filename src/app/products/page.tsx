import type { Metadata } from "next";
import EnterpriseCatalog from "@/components/EnterpriseCatalog";

export const metadata: Metadata = {
  title: "Enterprise Products & Software Licensing | Apple, Microsoft, Adobe | SkyEagle Technologies",
  description:
    "Authorized enterprise IT hardware and commercial software licensing in Bengaluru: Apple (MacBook, iPhone, iPad, Mac), Microsoft 365 & Volume Licenses, Adobe Creative Cloud & Acrobat, Dell, HP, Lenovo, Cisco, Fortinet & Sophos.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-dark-bg pt-8 pb-16">
      <EnterpriseCatalog />
    </div>
  );
}
