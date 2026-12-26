import type { Metadata } from "next";
import { RavenHome } from "@/components/raven/RavenHome";
import { ravenBookOne } from "@/data/ravenBook";

export const metadata: Metadata = {
  title: `${ravenBookOne.title}: ${ravenBookOne.subtitle}`,
  description: `${ravenBookOne.tagline} ${ravenBookOne.title}: ${ravenBookOne.subtitle} by ${ravenBookOne.author}. ${ravenBookOne.imprint}.`,
};

export default function Home() {
  return <RavenHome />;
}
