import {
  ThinkTankFeaturesBar,
  ThinkTankFooter,
  ThinkTankGallery,
  ThinkTankHeader,
  ThinkTankHero,
  ThinkTankLocationSection,
  ThinkTankWorkspaceSolutions,
} from "@/components/think-tank";

export default function ThinkTankPage() {
  return (
    <>
      <ThinkTankHeader />
      <main>
        <ThinkTankHero />
        <ThinkTankFeaturesBar />
        <ThinkTankWorkspaceSolutions />
        <ThinkTankLocationSection />
        <ThinkTankGallery />
      </main>
      <ThinkTankFooter />
    </>
  );
}
