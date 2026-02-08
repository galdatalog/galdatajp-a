import React from 'react';
import SectionTitle from '../components/SectionTitle';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english="Privacy Policy" centered={true} />
        
        <div className="prose prose-stone mx-auto text-sm leading-relaxed">
          <p className="font-bold">Effective Date: January 30, 2026</p>
          <p>
            Gal Data Labs ("we," "us," "our") operates ギャルスカン. This Privacy Policy explains how we collect, use, and protect your personal information.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">1. INFORMATION WE COLLECT</h3>
          <p><strong>Account Information:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Email address (required for account creation)</li>
            <li>Username (if provided)</li>
            <li>Account preferences and settings</li>
          </ul>
          <p className="mt-4"><strong>Payment Information:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Processed by Gumroad (third-party payment processor)</li>
            <li>We never store your credit card or payment details</li>
            <li>We receive only: transaction ID, purchase date, and credit pack purchased</li>
          </ul>
          <p className="mt-4"><strong>Uploaded Content:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Scanned images you upload for translation</li>
            <li>Stored temporarily (up to 48 hours) for processing</li>
            <li>Automatically deleted after translation is complete</li>
            <li>We do not retain copies of your uploads</li>
          </ul>
          <p className="mt-4"><strong>Usage Data:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Scans translated (count and timestamp)</li>
            <li>Credits remaining in your account</li>
            <li>Feature usage (which tools you use)</li>
            <li>Translation history (while you have active credits/subscription)</li>
          </ul>
          <p className="mt-4"><strong>Technical Data:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Referring website</li>
            <li>Pages visited and time spent</li>
            <li>Standard server logs</li>
          </ul>
          <p className="mt-4"><strong>Analytics:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We use Google Analytics (anonymized IP addresses)</li>
            <li>Cookie data for session management</li>
            <li>Aggregate usage statistics</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">2. HOW WE USE YOUR INFORMATION</h3>
          <p>We use collected information to:</p>
          <p><strong>Provide the Service:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Process your uploaded scans for translation</li>
            <li>Deliver translation results</li>
            <li>Track credit/subscription usage</li>
            <li>Maintain your account and translation history</li>
            <li>Send service-related communications</li>
          </ul>
          <p className="mt-4"><strong>Improve the Service:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Analyze usage patterns to enhance features</li>
            <li>Identify and fix technical issues</li>
            <li>Develop new tools and capabilities</li>
            <li>Optimize translation accuracy</li>
          </ul>
          <p className="mt-4"><strong>Communicate:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Send account notifications</li>
            <li>Respond to support requests</li>
            <li>Share product updates (if you opt in)</li>
            <li>Send occasional newsletters (if subscribed to Gal Data Press)</li>
          </ul>
          <p className="mt-4"><strong>Legal & Security:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Prevent fraud and abuse</li>
            <li>Enforce our Terms of Service</li>
            <li>Comply with legal obligations</li>
            <li>Respond to legal requests</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">3. DATA STORAGE & SECURITY</h3>
          <p><strong>Where Data is Stored:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Servers located in [United States / specify region]</li>
            <li>Cloud infrastructure provided by [AWS / Google Cloud / specify]</li>
            <li>Data encrypted in transit (HTTPS/TLS)</li>
            <li>Data encrypted at rest</li>
          </ul>
          
          <p className="mt-4"><strong>How Long We Store Data:</strong></p>
          <div className="border border-gray-200 mt-4 mb-4">
             <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50">
                <div className="p-3 font-bold text-xs uppercase tracking-widest">Data Type</div>
                <div className="p-3 font-bold text-xs uppercase tracking-widest">Retention Period</div>
             </div>
             <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 text-xs font-bold">UPLOADED SCANS</div>
                <div className="p-3 text-xs">48 HOURS MAX, THEN DELETED</div>
             </div>
             <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 text-xs font-bold">TRANSLATION RESULTS</div>
                <div className="p-3 text-xs">WHILE YOU HAVE CREDITS, OR SUBSCRIPTION IS ACTIVE</div>
             </div>
             <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 text-xs font-bold">ACCOUNT INFO</div>
                <div className="p-3 text-xs">UNTIL YOU DELETE YOUR ACCOUNT</div>
             </div>
             <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 text-xs font-bold">USAGE LOGS</div>
                <div className="p-3 text-xs">90 DAYS</div>
             </div>
             <div className="grid grid-cols-2">
                <div className="p-3 text-xs font-bold">PAYMENT RECORDS</div>
                <div className="p-3 text-xs">7 YEARS (TAX COMPLIANCE)</div>
             </div>
          </div>

          <p className="mt-4"><strong>Security Measures:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Industry-standard encryption</li>
            <li>Secure authentication</li>
            <li>Regular security audits</li>
            <li>Access controls and monitoring</li>
            <li>Automated threat detection</li>
          </ul>
          <p className="mt-4"><strong>Your Responsibility:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Maintain secure password</li>
            <li>Do not share account access</li>
            <li>Notify us immediately of any security breach</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">4. DATA SHARING & THIRD PARTIES</h3>
          <p>We DO NOT sell your data. Ever.</p>
          <p>We share data only with:</p>
          
          <p className="mt-4"><strong>Payment Processor (Gumroad):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Processes credit pack purchases</li>
            <li>Subject to their privacy policy</li>
            <li>We receive minimal transaction data only</li>
          </ul>

          <p className="mt-4"><strong>Hosting Provider:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Necessary for service operation</li>
            <li>Bound by data processing agreements</li>
            <li>Access limited to technical maintenance</li>
          </ul>

          <p className="mt-4"><strong>Translation API (Google Cloud Translation):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Processes your uploaded text for translation</li>
            <li>Bound by enterprise agreements</li>
            <li>Does not retain your data</li>
          </ul>

          <p className="mt-4"><strong>Analytics (Google Analytics):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Anonymized usage data only</li>
            <li>IP addresses are masked</li>
            <li>You can opt out via browser settings</li>
          </ul>

          <p className="mt-4"><strong>Legal Requirements:</strong> We may disclose data if required by:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Valid legal process (subpoena, court order)</li>
            <li>Protection of our rights or safety</li>
            <li>Investigation of fraud or abuse</li>
            <li>Compliance with applicable laws</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">5. YOUR RIGHTS & CHOICES</h3>
          <p><strong>Access & Export:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>View your account information anytime</li>
            <li>Export your translation history</li>
            <li>Request a copy of all your data</li>
          </ul>

          <p className="mt-4"><strong>Deletion:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Delete your account at any time</li>
            <li>We will delete your data within 30 days</li>
            <li>Some data retained for legal compliance (payment records)</li>
          </ul>

          <p className="mt-4"><strong>Correction:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Update your account information</li>
            <li>Contact us to correct inaccuracies</li>
          </ul>

          <p className="mt-4"><strong>Opt-Out:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Unsubscribe from marketing emails (link in every email)</li>
            <li>Disable cookies in browser settings</li>
            <li>Opt out of Google Analytics via browser extension</li>
          </ul>

          <p className="mt-4"><strong>Do Not Sell:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We don't sell your data, so there's nothing to opt out of</li>
            <li>California residents: See CCPA section below</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">6. COOKIES & TRACKING</h3>
          <p><strong>Cookies We Use:</strong></p>
          <p className="mt-2"><strong>Essential Cookies:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Authentication (keeps you logged in)</li>
            <li>Security (prevents fraud)</li>
            <li>Preferences (remembers your settings)</li>
            <li>These are required for the service to function</li>
          </ul>
          
          <p className="mt-4"><strong>Analytics Cookies:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Google Analytics (usage statistics)</li>
            <li>Performance monitoring</li>
            <li>You can disable these in browser settings</li>
          </ul>

          <p className="mt-4"><strong>No Advertising Cookies:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not use advertising or tracking cookies</li>
            <li>We do not participate in ad networks</li>
          </ul>

          <p className="mt-4"><strong>How to Control Cookies:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Browser settings (Chrome, Firefox, Safari all allow cookie management)</li>
            <li>Google Analytics Opt-out: <a href="#" className="text-gal-pink hover:underline">[link to browser extension]</a></li>
            <li>Disabling cookies may affect functionality</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">7. INTERNATIONAL USERS & GDPR</h3>
          <p><strong>European Union Users:</strong></p>
          <p>Under GDPR, you have additional rights:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Right to access your data</li>
            <li>Right to rectification (correction)</li>
            <li>Right to erasure ("right to be forgotten")</li>
            <li>Right to restrict processing</li>
            <li>Right to data portability</li>
            <li>Right to object to processing</li>
            <li>Right to withdraw consent</li>
          </ul>

          <p className="mt-4"><strong>Legal Basis for Processing:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Contract performance (providing the service)</li>
            <li>Legitimate interests (improving service, security)</li>
            <li>Consent (marketing communications)</li>
          </ul>

          <p className="mt-4"><strong>Data Transfers:</strong> If you're in the EU, your data may be transferred to the US. We ensure adequate safeguards through standard contractual clauses.</p>
          <p className="mt-4"><strong>Contact Our DPO:</strong> For GDPR requests: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
          
          <p className="mt-4"><strong>Other Regions:</strong> We comply with applicable privacy laws worldwide, including:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>California (CCPA) - see below</li>
            <li>Canada (PIPEDA)</li>
            <li>Japan (APPI)</li>
            <li>Australia (Privacy Act)</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">8. CALIFORNIA RESIDENTS (CCPA)</h3>
          <p><strong>Your Rights:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Know what personal information we collect</li>
            <li>Know if we sell or share data (we don't)</li>
            <li>Access your data</li>
            <li>Delete your data</li>
            <li>Opt out of sales (not applicable - we don't sell)</li>
            <li>Non-discrimination for exercising rights</li>
          </ul>
          <p className="mt-4">
            <strong>To Exercise Rights:</strong> Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a> with subject "CCPA Request"
            We will respond within 45 days.
          </p>
          
          <p className="mt-4"><strong>Data We Collect (CCPA Categories):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Identifiers (email, IP address)</li>
            <li>Commercial information (purchase history)</li>
            <li>Internet activity (usage data)</li>
            <li>We do NOT collect: sensitive personal information, biometric data, precise geolocation</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">9. CHILDREN'S PRIVACY</h3>
          <p>
            ギャルスカン is not intended for users under 18 years of age (or 13 in some jurisdictions).
            We do not knowingly collect data from children. If you believe a child has provided us with personal information, contact us immediately at <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a> and we will delete it.
            <strong>Parents: Please supervise your children's internet use.</strong>
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">10. CHANGES TO THIS POLICY</h3>
          <p>We may update this Privacy Policy periodically. Changes will be posted on this page with a new "Effective Date."</p>
          <p className="mt-2"><strong>Notification:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Minor changes: Posted on website</li>
            <li>Significant changes: Email notification 30 days in advance</li>
            <li>Continued use after changes = acceptance</li>
          </ul>
          <p className="mt-4"><strong>Your Options:</strong> If you disagree with changes, you may delete your account before they take effect.</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">11. CONTACT US</h3>
          <p><strong>For privacy questions or requests:</strong></p>
          <p><strong>Email:</strong> <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a> <strong>Support:</strong> <a href="mailto:hello@galdatalabs.com" className="text-gal-pink hover:underline">hello@galdatalabs.com</a></p>
          <p><strong>Mailing Address:</strong> Gal Data Labs [Your Business Address] [City, State, ZIP]</p>
          <p><strong>Response Time:</strong> We respond to privacy requests within 30 days (45 days for CCPA requests).</p>
          <p className="mt-8 italic">
            By using ギャルスカン, you acknowledge that you have read and understood this Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;