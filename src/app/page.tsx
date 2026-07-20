import {
  BuildStatusSection,
  CompanyContactSection,
  DemosPreviewSection,
  Hero,
  ProductsOverviewSection,
  SelectedWorkSection,
  ServicesSection,
  TheFutureSection,
  WhatWeDoSection,
} from "@/components/site";

export default function Home() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <div>
        <Hero />
        <WhatWeDoSection />
        <ProductsOverviewSection />
        <SelectedWorkSection />
        <BuildStatusSection />
        <TheFutureSection />
        <ServicesSection />
        <DemosPreviewSection />
        <CompanyContactSection />
      </div>
    </div>
  );
}
