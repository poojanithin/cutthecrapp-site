export const metadata = {
  title: 'Terms of Service — CutTheCrapp',
  description: 'Terms and conditions for using the CutTheCrapp hiring platform.',
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 font-sans text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: 10 May 2026</p>

      <p className="mb-6">
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the CutTheCrapp platform, including the hirer web application and the candidate mobile application (collectively, the &ldquo;Service&rdquo;), operated by CutTheCrapp (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). By creating an account or using the Service, you agree to these Terms.
      </p>

      <Section title="1. Eligibility">
        <ul className="list-disc pl-5 space-y-1">
          <li>You must be at least 18 years old to use the Service.</li>
          <li>Hirer accounts are available by invitation only. You must have a valid invite link to create a hirer account.</li>
          <li>Candidate accounts are open to anyone meeting the age requirement.</li>
          <li>You must provide accurate information during registration and keep your account credentials secure.</li>
        </ul>
      </Section>

      <Section title="2. The Service">
        <p>CutTheCrapp is a skills-based hiring platform that connects candidates with hirers through anonymous, evidence-based matching. We are a technology platform — not an employer, recruiter, or employment agency.</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>We do not guarantee employment or hiring outcomes.</li>
          <li>We do not make hiring decisions — hirers make their own decisions based on the evidence presented.</li>
          <li>We do not verify the accuracy of information provided by users (skills, experience, company details).</li>
          <li>Matching is based on skills, assessments, and structured criteria — not demographics, photos, or personal identity.</li>
        </ul>
      </Section>

      <Section title="3. Candidate Responsibilities">
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide truthful information about your skills, experience, and qualifications.</li>
          <li>Complete assessments honestly without external assistance, AI tools, or impersonation.</li>
          <li>Do not apply to roles you have no genuine interest in or qualification for.</li>
          <li>Respect the application limit (maximum active applications as configured by the platform).</li>
          <li>Do not share assessment questions or answers with others.</li>
          <li>Respond to outreach from matched hirers in a timely and professional manner.</li>
        </ul>
      </Section>

      <Section title="4. Hirer Responsibilities">
        <ul className="list-disc pl-5 space-y-1">
          <li>Post roles in good faith with genuine intent to hire.</li>
          <li>Provide accurate role descriptions, requirements, and compensation information.</li>
          <li>Review candidates actively — roles that receive no hirer activity may be automatically archived (ghost job prevention).</li>
          <li>Do not use candidate data obtained through the platform for purposes other than evaluating them for the posted role.</li>
          <li>Do not share candidate identity information with unauthorized parties.</li>
          <li>Communicate respectfully through the platform relay system.</li>
          <li>Do not discriminate based on protected characteristics (race, gender, religion, nationality, disability, age).</li>
        </ul>
      </Section>

      <Section title="5. Anonymous Matching">
        <ul className="list-disc pl-5 space-y-1">
          <li>Candidate identity (name, contact details) is hidden from hirers until a mutual match occurs.</li>
          <li>Hirers review candidates based on skills, projects, assessment results, and voice transcripts only.</li>
          <li>City and demographic information are not shown to hirers during the review process.</li>
          <li>After a match, communication occurs through our anonymous email relay. Neither party&apos;s real email is revealed by the platform.</li>
          <li>Users may choose to share their direct contact details voluntarily after matching.</li>
        </ul>
      </Section>

      <Section title="6. Assessments and Integrity">
        <ul className="list-disc pl-5 space-y-1">
          <li>MCQ assessments and voice responses are part of the matching process.</li>
          <li>We monitor for integrity violations including: tab switching, speed anomalies, and screenshot attempts.</li>
          <li>Integrity flags are visible to hirers as part of the candidate review.</li>
          <li>Repeated integrity violations may result in account suspension.</li>
          <li>Assessment results are used for matching purposes only and are not shared outside the platform except with matched hirers and their designated reviewers.</li>
        </ul>
      </Section>

      <Section title="7. Communication Relay">
        <ul className="list-disc pl-5 space-y-1">
          <li>After a match, hirers can reach out to candidates through our email relay system.</li>
          <li>The relay protects both parties&apos; email addresses.</li>
          <li>Relay addresses expire after 30 days of inactivity.</li>
          <li>Messages are forwarded — we do not read, store, or analyze message content (only metadata for delivery).</li>
          <li>Abuse of the relay system (spam, harassment, unsolicited commercial messages) will result in account termination.</li>
        </ul>
      </Section>

      <Section title="8. Review Sharing">
        <ul className="list-disc pl-5 space-y-1">
          <li>Hirers may share anonymized candidate profiles with designated reviewers (e.g., team leads) for feedback.</li>
          <li>Shared reviews never include candidate names, contact information, or demographic data.</li>
          <li>Review links are time-limited and require email verification (OTP) to access.</li>
          <li>Reviewers may only use shared information for the purpose of providing hiring feedback to the sharing hirer.</li>
        </ul>
      </Section>

      <Section title="9. Prohibited Conduct">
        <p>You may not:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Create multiple accounts or share account credentials.</li>
          <li>Scrape, crawl, or automatically extract data from the platform.</li>
          <li>Attempt to de-anonymize candidates before a match.</li>
          <li>Use the platform to discriminate against protected groups.</li>
          <li>Post fraudulent, misleading, or ghost job listings.</li>
          <li>Harass, threaten, or abuse other users through the platform.</li>
          <li>Reverse-engineer, decompile, or attempt to access the platform&apos;s source code.</li>
          <li>Use automated tools or bots to interact with the platform.</li>
          <li>Circumvent rate limits, application limits, or security measures.</li>
        </ul>
      </Section>

      <Section title="10. Account Termination">
        <ul className="list-disc pl-5 space-y-1">
          <li>You may delete your account at any time. Upon deletion, your personal data will be erased within 30 days.</li>
          <li>We may suspend or terminate accounts that violate these Terms, with or without notice.</li>
          <li>Hirer roles are automatically archived after periods of inactivity (ghost job prevention).</li>
          <li>Terminated accounts cannot be reactivated. You may create a new account only with our permission.</li>
        </ul>
      </Section>

      <Section title="11. Intellectual Property">
        <ul className="list-disc pl-5 space-y-1">
          <li>The CutTheCrapp platform, brand, and technology are our intellectual property.</li>
          <li>Content you submit (profile data, assessments, messages) remains yours, but you grant us a license to use it for providing the Service.</li>
          <li>MCQ questions in our question bank are platform property and may not be copied or redistributed.</li>
        </ul>
      </Section>

      <Section title="12. Limitation of Liability">
        <ul className="list-disc pl-5 space-y-1">
          <li>The Service is provided &ldquo;as is&rdquo; without warranties of any kind.</li>
          <li>We are not liable for hiring decisions, employment outcomes, or the conduct of other users.</li>
          <li>We are not liable for data loss due to circumstances beyond our reasonable control.</li>
          <li>Our total liability to you shall not exceed the amount you paid us in the 12 months preceding the claim (if any).</li>
          <li>We are not responsible for the accuracy of information provided by other users.</li>
        </ul>
      </Section>

      <Section title="13. Dispute Resolution">
        <p>These Terms are governed by the laws of the United Arab Emirates. Any disputes arising from these Terms or your use of the Service shall be resolved through the courts of Dubai, UAE, unless otherwise required by applicable law.</p>
      </Section>

      <Section title="14. Changes to These Terms">
        <p>We may update these Terms from time to time. We will notify registered users of material changes via email or in-app notification at least 14 days before the changes take effect. Continued use of the Service after changes take effect constitutes acceptance of the updated Terms.</p>
      </Section>

      <Section title="15. Contact">
        <p>For questions about these Terms:</p>
        <p className="mt-1">Email: <a href="mailto:founder@cutthecrapp.me" className="text-teal-600 underline">founder@cutthecrapp.me</a></p>
        <p>Website: cutthecrapp.me</p>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <div className="text-sm leading-relaxed text-gray-700">{children}</div>
    </section>
  );
}
