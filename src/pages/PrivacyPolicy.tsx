import { Layout } from "@/components/layout/Layout";

import { Seo } from "@/components/Seo";
export default function PrivacyPolicy() {
  return (
    <Layout>
      <Seo
        title="Privacy Policy | Kuber Technologies"
        description="How Kuber Intelligent Tech Systems (Pvt) Ltd, trading as Kuber Technologies, collects, uses and protects your personal information."
        path="/privacy-policy"
      />
      <div className="pt-24 pb-16">
        <div className="container-custom max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Effective Date: April 13, 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground/80 space-y-8">
            {/* 1. Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">1. Introduction</h2>
              <p>
                Welcome to Kuber Technologies ("Kuber," "we," "our," or "us"). Kuber Technologies is a technology company registered in Zimbabwe and operating through its digital platform at www.Kuber.co.zw. We are committed to protecting your personal information and your right to privacy.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us in any way. Please read this policy carefully. If you disagree with its terms, please discontinue use of our platform.
              </p>
            </section>

            {/* 2. Information We Collect */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">2. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways depending on how you interact with Kuber Technologies.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6">2.1 Personal Information You Provide</h3>
              <p>When you register an account, request services, or contact us, you may voluntarily provide:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Full name and identity documents</li>
                <li>Email address and phone number</li>
                <li>Residential or business address</li>
                <li>Financial information, including payment details and bank account information</li>
                <li>National ID number or passport number (where required for verification)</li>
                <li>Any other information you choose to provide</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6">2.2 Information Collected Automatically</h3>
              <p>When you access our platform, we automatically collect certain technical data, including:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>IP address and geographic location data</li>
                <li>Browser type, version, and settings</li>
                <li>Device type, operating system, and unique device identifiers</li>
                <li>Pages visited, time spent, and referring URLs</li>
                <li>Log files and usage activity data</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6">2.3 Information from Third Parties</h3>
              <p>
                We may receive information about you from third-party partners such as identity verification providers, financial institutions, payment processors, and public databases to the extent permitted by applicable law.
              </p>
            </section>

            {/* 3. How We Use Your Information */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">3. How We Use Your Information</h2>
              <p>Kuber Technologies uses the information we collect for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>To create and manage your account and provide our services</li>
                <li>To process transactions and send related confirmations and receipts</li>
                <li>To verify your identity and comply with Know Your Customer (KYC) requirements</li>
                <li>To comply with legal and regulatory obligations under Zimbabwean law and applicable international standards</li>
                <li>To detect, investigate, and prevent fraudulent transactions and other illegal activities</li>
                <li>To improve our platform, products, and customer experience</li>
                <li>To communicate with you regarding updates, promotions, and support</li>
                <li>To respond to your inquiries, feedback, and service requests</li>
                <li>To enforce our Terms and Conditions and other agreements</li>
              </ul>
            </section>

            {/* 4. Legal Basis for Processing */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">4. Legal Basis for Processing</h2>
              <p>Kuber Technologies processes your personal data on the following lawful bases:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Contractual necessity</strong> – to fulfil our obligations under a contract with you</li>
                <li><strong>Legal obligation</strong> – to comply with applicable laws and regulatory requirements</li>
                <li><strong>Legitimate interests</strong> – to operate, improve, and secure our services</li>
                <li><strong>Consent</strong> – where you have expressly agreed to specific processing activities</li>
              </ul>
              <p>You have the right to withdraw consent at any time where consent is the basis for processing, without affecting the lawfulness of processing carried out prior to withdrawal.</p>
            </section>

            {/* 5. Disclosure of Your Information */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">5. Disclosure of Your Information</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your data with:</p>

              <h3 className="text-xl font-semibold text-foreground mt-6">5.1 Service Providers</h3>
              <p>
                We may engage trusted third-party service providers to perform functions on our behalf, including payment processing, cloud hosting, data analytics, customer support, and identity verification. These parties are contractually bound to use your information only as directed by Kuber Technologies.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6">5.2 Regulatory and Legal Authorities</h3>
              <p>
                We may disclose your information when required to do so by law or in response to valid requests by public authorities, including the Reserve Bank of Zimbabwe (RBZ), Zimbabwe Revenue Authority (ZIMRA), law enforcement agencies, or courts of competent jurisdiction.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6">5.3 Business Transfers</h3>
              <p>
                In the event of a merger, acquisition, restructuring, or sale of all or part of our business assets, your personal information may be transferred as part of that transaction. We will notify you of any such change via our platform or email.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6">5.4 With Your Consent</h3>
              <p>We may share your information with other parties when you have given us your explicit consent to do so.</p>
            </section>

            {/* 6. Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">6. Data Retention</h2>
              <p>
                We retain your personal information only for as long as is necessary to fulfil the purposes for which it was collected, including compliance with legal, accounting, or reporting requirements.
              </p>
              <p>
                In accordance with Zimbabwean financial regulations and anti-money laundering (AML) requirements, transaction and identity records may be retained for a minimum of seven (7) years. After the applicable retention period, your data will be securely deleted or anonymised.
              </p>
            </section>

            {/* 7. Security */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">7. Security of Your Information</h2>
              <p>
                Kuber Technologies employs industry-standard technical, administrative, and physical security measures to protect your personal information from unauthorised access, disclosure, alteration, and destruction. These measures include:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Encryption of data in transit using SSL/TLS protocols</li>
                <li>Encryption of sensitive data at rest</li>
                <li>Role-based access controls and multi-factor authentication for internal systems</li>
                <li>Regular security assessments, penetration testing, and vulnerability management</li>
                <li>Staff training on data protection and information security</li>
              </ul>
              <p>
                Despite these measures, no transmission of data over the internet or electronic storage system can be guaranteed to be completely secure. If you believe your interaction with us is no longer secure, please contact us immediately.
              </p>
            </section>

            {/* 8. Your Rights */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">8. Your Rights</h2>
              <p>Subject to applicable law, you have the following rights in respect of your personal data:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Right of access</strong> – to request a copy of the personal data we hold about you</li>
                <li><strong>Right to rectification</strong> – to request correction of inaccurate or incomplete information</li>
                <li><strong>Right to erasure</strong> – to request deletion of your data, subject to legal retention obligations</li>
                <li><strong>Right to restriction</strong> – to request that we limit the processing of your data in certain circumstances</li>
                <li><strong>Right to data portability</strong> – to request transfer of your data to another service provider</li>
                <li><strong>Right to object</strong> – to object to processing based on our legitimate interests</li>
                <li><strong>Right to withdraw consent</strong> – where processing is based on consent</li>
              </ul>
              <p>
                To exercise any of these rights, please submit a written request to our Data Protection Officer at the contact details provided in Section 13 below. We will respond within 30 days. We may need to verify your identity before processing your request.
              </p>
            </section>

            {/* 9. Cookies */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">9. Cookies and Tracking Technologies</h2>
              <p>
                Our platform uses cookies and similar tracking technologies to enhance user experience, analyse usage patterns, and deliver relevant content. Cookies are small files stored on your device that help us recognise you on return visits.
              </p>
              <p>
                You may configure your browser to refuse all cookies or to alert you when cookies are being sent. However, disabling cookies may affect the functionality of certain features of our platform.
              </p>
              <p>We may use the following types of cookies:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Essential cookies</strong> – required for the platform to function correctly</li>
                <li><strong>Analytics cookies</strong> – to understand how users interact with our platform</li>
                <li><strong>Preference cookies</strong> – to remember your settings and personalise your experience</li>
                <li><strong>Marketing cookies</strong> – used to deliver advertisements relevant to your interests (only with your consent)</li>
              </ul>
            </section>

            {/* 10. Third-Party Links */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">10. Third-Party Links</h2>
              <p>
                Our platform may contain links to third-party websites and services. We are not responsible for the privacy practices or content of those third parties. We encourage you to read the privacy policies of any third-party sites you visit.
              </p>
            </section>

            {/* 11. Children's Privacy */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">11. Children's Privacy</h2>
              <p>
                Our services are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that we have inadvertently collected personal data from a child, we will take prompt steps to delete that information. If you believe we have collected information from a minor, please contact us immediately.
              </p>
            </section>

            {/* 12. Changes */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">12. Changes to This Privacy Policy</h2>
              <p>
                Kuber Technologies reserves the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page with a revised effective date. We encourage you to review this policy periodically to stay informed about how we protect your information.
              </p>
              <p>
                Where changes are material, we will notify you through our platform or via the email address associated with your account prior to the changes taking effect.
              </p>
            </section>

            {/* 13. Contact Us */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground">13. Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer:
              </p>
              <div className="bg-secondary/50 rounded-xl p-6 mt-4">
                <p className="font-semibold text-foreground">Kuber Technologies</p>
                <p>Website: <a href="https://www.kuber.co.zw" className="text-primary hover:underline">www.Kuber.co.zw</a></p>
                <p>Email: <a href="mailto:info@kuber.co.zw" className="text-primary hover:underline">info@kuber.co.zw</a></p>
                <p>Location: Harare, Zimbabwe</p>
              </div>
              <p className="italic mt-4 text-muted-foreground">
                We are committed to resolving any concerns you have about our handling of your personal information in a fair and timely manner.
              </p>
            </section>

            <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Kuber Technologies. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
