import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { CTASection } from "@/components/home/CTASection";
import { ValueStrip } from "@/components/home/ValueStrip";
import { EmailFeature } from "@/components/home/EmailFeature";
import { WebsiteSolutions } from "@/components/home/WebsiteSolutions";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AboutBrief } from "@/components/home/AboutBrief";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ValueStrip />
      <ServicesOverview />
      <WhyChooseUs />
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
