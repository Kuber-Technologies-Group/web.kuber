import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { CTASection } from "@/components/home/CTASection";
import { ValueStrip } from "@/components/home/ValueStrip";
import { EmailFeature } from "@/components/home/EmailFeature";
import { WebsiteSolutions } from "@/components/home/WebsiteSolutions";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AboutBrief } from "@/components/home/AboutBrief";
import { DomainCallout } from "@/components/domain/DomainCallout";

import { Seo } from "@/components/Seo";
const Index = () => {
  return (
    <Layout>
      <Seo
        title="Kuber Technologies | Websites, Business Email & IT in Bulawayo, Zimbabwe"
        description="Professional websites, business email from $3.99/month, .co.zw domains, hosting and IT support for Zimbabwean businesses. Local team in Bulawayo."
        path="/"
      />
      <HeroSection />
      <ValueStrip />
      <ServicesOverview />
      <DomainCallout id="domains" />
      <IndustriesSection />
      <WebsiteSolutions />
      <EmailFeature />
      <PortfolioSection />
      {/* <Testimonials /> hidden until real client quotes are approved; edit content in Testimonials.tsx */}
      <ProcessSection />
      <AboutBrief />
      <CTASection />
    </Layout>
  );
};

export default Index;
