import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { Testimonials } from "@/components/home/Testimonials";
import { CTASection } from "@/components/home/CTASection";
import { ValueStrip } from "@/components/home/ValueStrip";
import { EmailFeature } from "@/components/home/EmailFeature";
import { WebsiteSolutions } from "@/components/home/WebsiteSolutions";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AboutBrief } from "@/components/home/AboutBrief";
import { DomainSearch } from "@/components/domain/DomainSearch";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ValueStrip />
      <ServicesOverview />
      <DomainSearch id="domains" />
      <WhyChooseUs />
      <IndustriesSection />
      <WebsiteSolutions />
      <EmailFeature />
      <PortfolioSection />
      <Testimonials />
      <ProcessSection />
      <AboutBrief />
      <CTASection />
    </Layout>
  );
};

export default Index;
