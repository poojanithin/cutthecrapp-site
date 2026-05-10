export const metadata = {
  title: 'Privacy Policy — CutTheCrapp',
  description: 'How CutTheCrapp collects, uses, and protects your personal data.',
};

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 font-sans text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: 10 May 2026</p>

      <p className="mb-6">
        CutTheCrapp (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates the CutTheCrapp hiring platform, including the hirer web application and the candidate mobile application. This Privacy Policy explains how we collect, use, store, and protect your personal data in compliance with the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021, &ldquo;PDPL&rdquo;) and the EU General Data Protection Regulation (&ldquo;GDPR&rdquo;) where applicable.
      </p>

      <Section title="1. Data Controller">
        <p>CutTheCrapp is the data controller for personal data processed through our platform. For questions about this policy or your data rights, contact us at <a href="mailto:founder@cutthecrapp.me" className="text-teal-600 underline">founder@cutthecrapp.me</a>.</p>
      </Section>

      <Section title="2. Data We Collect">
        <h4 className="font-semibold mt-3 mb-1">Candidates:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Account information: email address, password (hashed)</li>
          <li>Profile data: first name, last name, city, country, work preference, years of experience</li>
          <li>Skills: primary skills, secondary skills</li>
          <li>Impact examples: project descriptions and scale indicators</li>
          <li>Assessment data: MCQ responses, voice recordings, transcripts</li>
          <li>Application data: roles applied to, swipe decisions, match status</li>
          <li>Device information: push notification tokens (for mobile notifications)</li>
        </ul>
        <h4 className="font-semibold mt-3 mb-1">Hirers:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Account information: email address, password (hashed)</li>
          <li>Company information: company name, contact email</li>
          <li>Role postings: job details, requirements, matching criteria</li>
          <li>Decisions: shortlist, pass, skip actions on candidates</li>
          <li>Communications: outreach messages sent through our relay system</li>
        </ul>
        <h4 className="font-semibold mt-3 mb-1">Automatically collected:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Login timestamps and last active dates</li>
          <li>Audit logs of platform actions (no message content logged)</li>
        </ul>
      </Section>

      <Section title="3. How We Use Your Data">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Matching:</strong> We use candidate skills, experience, and assessment results to match candidates with relevant roles. Matching is based on skills and evidence only — never on demographics, name, photo, or location bias.</li>
          <li><strong>Anonymous review:</strong> Hirers review candidates anonymously. Candidate identity (name, contact details) is only revealed after a mutual match.</li>
          <li><strong>Communication relay:</strong> We facilitate communication between matched hirers and candidates through an anonymous email relay. Neither party&apos;s real email is revealed unless they choose to share it directly.</li>
          <li><strong>Platform improvement:</strong> Aggregated, anonymized data may be used to improve matching algorithms and platform features.</li>
          <li><strong>Notifications:</strong> We send push notifications and emails for matches, application updates, and platform activity.</li>
        </ul>
      </Section>

      <Section title="4. Legal Basis for Processing">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Contract performance:</strong> Processing necessary to provide the matching service you signed up for.</li>
          <li><strong>Consent:</strong> Voice recordings, push notifications, and optional profile fields are collected with your explicit consent.</li>
          <li><strong>Legitimate interest:</strong> Platform security, fraud prevention, and service improvement.</li>
        </ul>
      </Section>

      <Section title="5. Data Sharing">
        <p>We do not sell your personal data. We share data only as follows:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>With matched parties:</strong> After a mutual match, limited candidate information (first name, skills, assessment summary) is shared with the hirer. Full identity is revealed only upon match.</li>
          <li><strong>With reviewers:</strong> Hirers may share anonymized candidate data (skills, scores, transcripts — never names or contact info) with designated reviewers via secure, time-limited links.</li>
          <li><strong>Service providers:</strong> We use Supabase (database/auth), SendGrid (email), Expo (push notifications). These providers process data on our behalf under data processing agreements.</li>
          <li><strong>Legal requirements:</strong> We may disclose data if required by UAE law or valid legal process.</li>
        </ul>
      </Section>

      <Section title="6. Data Retention">
        <ul className="list-disc pl-5 space-y-1">
          <li>Active accounts: data retained while your account is active.</li>
          <li>Audit logs: retained for 90 days, then automatically deleted.</li>
          <li>Email relay records: relay addresses expire after 30 days of inactivity.</li>
          <li>Review share links: expire after 3, 7, or 14 days (hirer-configured).</li>
          <li>Voice recordings: retained while the associated role is active, deleted when the role expires or is archived.</li>
          <li>Deleted accounts: personal data is erased within 30 days of account deletion. Anonymized aggregate data may be retained.</li>
        </ul>
      </Section>

      <Section title="7. Data Security">
        <ul className="list-disc pl-5 space-y-1">
          <li>All data transmitted over HTTPS with TLS 1.3.</li>
          <li>Passwords are hashed using bcrypt (never stored in plaintext).</li>
          <li>Row-level security (RLS) ensures users can only access their own data.</li>
          <li>OTP verification required for sensitive operations (review link access).</li>
          <li>Rate limiting on all API endpoints to prevent abuse.</li>
          <li>No candidate identity revealed to hirers before mutual match.</li>
        </ul>
      </Section>

      <Section title="8. Your Rights">
        <p>Under the UAE PDPL and GDPR (where applicable), you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Access:</strong> Request a copy of your personal data.</li>
          <li><strong>Rectification:</strong> Correct inaccurate data via your profile settings.</li>
          <li><strong>Erasure:</strong> Request deletion of your account and associated data.</li>
          <li><strong>Restriction:</strong> Request that we limit processing of your data.</li>
          <li><strong>Portability:</strong> Request your data in a machine-readable format.</li>
          <li><strong>Objection:</strong> Object to processing based on legitimate interest.</li>
          <li><strong>Withdraw consent:</strong> Withdraw consent for optional processing (e.g., voice recordings) at any time.</li>
        </ul>
        <p className="mt-2">To exercise these rights, contact <a href="mailto:founder@cutthecrapp.me" className="text-teal-600 underline">founder@cutthecrapp.me</a>. We will respond within 30 days.</p>
      </Section>

      <Section title="9. International Data Transfers">
        <p>Your data may be processed on servers located outside the UAE (our infrastructure provider Supabase operates in multiple regions). Where data is transferred internationally, we ensure appropriate safeguards are in place as required by the PDPL, including standard contractual clauses where applicable.</p>
      </Section>

      <Section title="10. Children">
        <p>Our platform is not intended for individuals under 18 years of age. We do not knowingly collect personal data from children. If we become aware that we have collected data from a child, we will delete it promptly.</p>
      </Section>

      <Section title="11. Cookies and Tracking">
        <p>We use essential cookies for authentication and session management only. We do not use advertising cookies, tracking pixels, or third-party analytics that track individual users across sites.</p>
      </Section>

      <Section title="12. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. We will notify registered users of material changes via email or in-app notification. The &ldquo;Last updated&rdquo; date at the top indicates the most recent revision.</p>
      </Section>

      <Section title="13. Contact">
        <p>For privacy inquiries, data requests, or complaints:</p>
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
