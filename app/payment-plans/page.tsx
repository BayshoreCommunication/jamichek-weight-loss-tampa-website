import PainRelief from "@/components/home/PainRelief";
import CherryWidget from "@/components/payment-plans/CherryWidget";
import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Plans | Medical Weight Loss Tampa",
  description:
    "Flexible monthly payment plans for medical weight loss and wellness care in Tampa, FL. Check your options with Cherry in minutes.",
  alternates: {
    canonical: "/payment-plans",
  },
};

const page = () => {
  return (
    <>
      <BreadcrumbSection
        title="Get the Care You Need with"
        highlight="Monthly Payment Plans"
        items={[
          { label: "Home", href: "/" },
          { label: "Payment Plans" }, // current page (no href)
        ]}
      />
      <section className="max-w-[1640px] mx-auto px-4 md:px-8 py-12 md:py-16">
        <CherryWidget />
      </section>
      <PainRelief />
    </>
  );
};

export default page;
