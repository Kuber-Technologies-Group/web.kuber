import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/Seo";

const Terms = () => (
  <Layout>
    <Seo title="Terms & Conditions | Kuber Technologies" description="How Kuber Technologies services are quoted and agreed." path="/terms" />
    <section className="section-padding bg-background">
      <div className="container-custom max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold text-foreground md:text-4xl">Terms &amp; Conditions</h1>
        <div className="space-y-5 text-muted-foreground">
          <p>
            These terms cover services provided by Kuber Intelligent Tech Systems (Pvt) Ltd, trading as Kuber Technologies.
          </p>
          <p>
            Each service is agreed in writing before work begins. Your quote or order confirms what is included, what it
            costs, the billing period and the support you can expect. Published prices, including the business email
            plans, are in US dollars.
          </p>
          <p>
            For the full service terms that apply to your order, or any question about them, email{" "}
            <a className="text-primary underline underline-offset-4" href="mailto:sales@kuber.co.zw">sales@kuber.co.zw</a>.
            How we handle personal information is explained in our{" "}
            <a className="text-primary underline underline-offset-4" href="/privacy-policy">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Terms;
