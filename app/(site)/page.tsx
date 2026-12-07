import { Hero } from "@/components/sections/Hero";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { Services } from "@/components/sections/Services";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Faq } from "@/components/sections/Faq";
import { Marquee } from "@/components/motion/Marquee";
import { getFeaturedCaseStudies } from "@/content/case-studies";

export default function HomePage() {
  const featured = getFeaturedCaseStudies();

  return (
    <main className="flex-1">
      <Hero />
      {/* Every word here is a kind of client in /content — not a claim. */}
      <Marquee
        items={["Hotels", "Schools", "Gyms", "Commodity trading", "Travel", "Manufacturing", "E-commerce", "Dashboards"]}
      />
      <WorkShowcase caseStudies={featured} />
      <Services />
      <AboutTeaser />
      <Faq withSchema />
      <ContactBlock />
    </main>
  );
}
