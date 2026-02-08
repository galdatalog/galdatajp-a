import React from 'react';
import SectionTitle from '../components/SectionTitle';

const TermsOfService: React.FC = () => {
  return (
    <div className="bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english="Terms of Service" centered={true} />
        
        <div className="prose prose-stone mx-auto text-sm leading-relaxed">
          <p className="font-bold">Effective Date: January 30, 2026</p>
          <p>
            Welcome to ギャルスカン ("GalScan"), operated by Gal Data Labs. By accessing or using our service, you agree to these Terms of Service.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">1. SERVICE DESCRIPTION</h3>
          <p>
            ギャルスカン is a translation and cultural annotation service. Users upload scanned images from their personal collections, and we process these images to provide translation and contextual information.
          </p>
          <p className="font-bold mt-2">
            Important: We do not host, store permanently, or distribute magazine content. We are a processing service only. Uploaded content is processed and deleted from our servers within 48 hours of translation completion.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">2. USER RESPONSIBILITIES & CERTIFICATIONS</h3>
          <p>By uploading content to our service, you certify that:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>You own or have rights to the content</strong> - You possess the physical copy of the material being scanned, or have explicit permission to digitize and translate it</li>
            <li><strong>Personal/Educational use</strong> - You are using this service for personal research, educational, or non-commercial purposes only</li>
            <li><strong>No unauthorized uploads</strong> - You will not upload content you don't have rights to access or translate</li>
            <li><strong>No commercial redistribution</strong> - You will not redistribute, resell, or commercially exploit translations without obtaining proper authorization from original copyright holders</li>
          </ul>
          <p className="mt-4">
            You understand that uploading copyrighted material without authorization may violate copyright law, and you assume all responsibility for your uploads.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">3. ACCEPTABLE USE POLICY</h3>
          <p><strong>Prohibited Activities:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Uploading current, commercially available magazines (these are reserved for future official partnerships)</li>
            <li>Mass redistribution or public sharing of translations</li>
            <li>Using automated tools, bots, or scripts to abuse the service</li>
            <li>Attempting to circumvent usage limits or access controls</li>
            <li>Uploading illegal, harmful, or inappropriate content</li>
            <li>Harassing other users or abusing customer support</li>
            <li>Reverse engineering or attempting to copy our technology</li>
          </ul>
          <p className="mt-4">
            <strong>Consequences:</strong> We reserve the right to warn, suspend, or permanently terminate accounts that violate these policies. Terminated accounts are not eligible for refunds.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">4. INTELLECTUAL PROPERTY</h3>
          <p><strong>Your Content:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You retain all ownership rights to content you upload</li>
            <li>By uploading, you grant us a limited, temporary license to process your content solely to provide our translation service</li>
            <li>We do not claim ownership of your uploads</li>
          </ul>
          <p className="mt-4"><strong>Our Content:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We retain all rights to our translations, annotations, cultural context, and analysis</li>
            <li>Our AI-generated briefings and interpretations are our intellectual property</li>
            <li>Translations are licensed to you for personal use only</li>
          </ul>
          <p className="mt-4"><strong>Platform:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>All aspects of the ギャルスカン platform, including design, code, algorithms, and branding, are owned by Gal Data Labs</li>
            <li>You may not copy, modify, or create derivative works without permission</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">5. ACCOUNT & CREDITS</h3>
          <p><strong>Account Creation:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You must provide accurate information when creating an account</li>
            <li>You are responsible for maintaining the security of your account</li>
            <li>You must notify us immediately of any unauthorized access</li>
          </ul>
          <p className="mt-4"><strong>Credits System:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Credits are purchased through Gumroad and redeemed via unique codes</li>
            <li>Credits never expire</li>
            <li>Credits are non-refundable once delivered (see Refund Policy)</li>
            <li>Credits are non-transferable between accounts</li>
            <li>We track credit usage server-side to prevent manipulation</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">6. LIMITATION OF LIABILITY</h3>
          <p><strong>Service Provided "As-Is":</strong></p>
          <p>
            ギャルスカン is provided on an "as-is" and "as-available" basis. We make no warranties, express or implied, including:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>No guarantee of translation accuracy - Translations are AI-assisted and may contain errors</li>
            <li>No guarantee of uptime - Service may be interrupted for maintenance or technical issues</li>
            <li>No guarantee of specific results - Cultural annotations are interpretive</li>
          </ul>
          <p className="mt-4"><strong>Liability Limitations:</strong></p>
          <p>To the maximum extent permitted by law:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We are not liable for any indirect, incidental, or consequential damages</li>
            <li>We are not liable for user misuse of the service</li>
            <li>We are not liable for copyright violations by users</li>
            <li>Our total liability is limited to the amount you paid for the service in the past 12 months</li>
            <li>We are not liable for data loss (maintain your own backups)</li>
          </ul>
          <p className="mt-4">
            <strong>User Responsibility:</strong> You are solely responsible for how you use translations and for any consequences of uploading copyrighted content.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">7. DMCA SAFE HARBOR COMPLIANCE</h3>
          <p>
            Gal Data Labs operates as a service provider under the Digital Millennium Copyright Act (DMCA) and similar international laws.
          </p>
          <p className="mt-4"><strong>Our Position:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not host or distribute copyrighted magazines</li>
            <li>We provide processing services for user-uploaded materials only</li>
            <li>Users are responsible for the content they upload</li>
          </ul>
          <p className="mt-4">
            <strong>Takedown Process:</strong> We respond promptly to valid DMCA takedown notices. Copyright owners may submit complaints to: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a>
          </p>
          <p className="mt-4"><strong>Required Information:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your contact information (name, address, email, phone)</li>
            <li>Description of the copyrighted work</li>
            <li>Description of the allegedly infringing material on our service</li>
            <li>Statement of good faith belief that use is unauthorized</li>
            <li>Statement under penalty of perjury that information is accurate</li>
            <li>Your physical or electronic signature</li>
          </ul>
          <p className="mt-4"><strong>Our Response:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We will investigate valid claims within 48 hours</li>
            <li>If valid, we will remove content and notify the user</li>
            <li>Repeat infringers will have their accounts terminated</li>
            <li>We maintain records of all DMCA complaints</li>
          </ul>
          <p className="mt-4">
            <strong>Counter-Notice:</strong> If you believe content was removed in error, you may submit a counter-notice to the same email address with supporting documentation.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">8. DATA & PRIVACY</h3>
          <p>
            Your use of ギャルスカン is also governed by our Privacy Policy, which explains how we collect, use, and protect your data. Key points:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Uploaded scans are deleted within 48 hours</li>
            <li>We do not sell your data</li>
            <li>Payment information is processed by Gumroad (not stored by us)</li>
            <li>We use minimal analytics to improve the service</li>
          </ul>
          <p className="mt-4">See our full Privacy Policy for details: <a href="/#/privacy" className="text-gal-pink hover:underline">[link]</a></p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">9. MODIFICATIONS TO SERVICE & TERMS</h3>
          <p>
            <strong>Service Changes:</strong> We reserve the right to modify, suspend, or discontinue any aspect of ギャルスカン at any time, with or without notice.
          </p>
          <p className="mt-2">
            <strong>Terms Changes:</strong> We may update these Terms of Service periodically. Changes will be posted on this page with a new "Effective Date." Continued use of the service after changes constitutes acceptance of the new terms.
          </p>
          <p className="mt-2">
            <strong>Notification:</strong> For significant changes, we will notify users via email at least 30 days in advance.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">10. TERMINATION</h3>
          <p><strong>By You:</strong> You may stop using the service and delete your account at any time. Unused credits are non-refundable.</p>
          <p className="mt-2"><strong>By Us:</strong> We may terminate or suspend your account immediately if you:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Violate these Terms of Service</li>
            <li>Engage in prohibited activities</li>
            <li>Abuse the service or other users</li>
            <li>Fail to pay fees owed</li>
            <li>Pose a security or legal risk</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">11. GOVERNING LAW & DISPUTES</h3>
          <p><strong>Jurisdiction:</strong> These Terms are governed by the laws of England/Gales without regard to conflict of law provisions.</p>
          <p className="mt-4"><strong>Dispute Resolution:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Informal Resolution: Contact us first at <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a> to attempt resolution</li>
            <li>Arbitration: If informal resolution fails, disputes will be resolved through binding arbitration</li>
            <li>Class Action Waiver: You agree to resolve disputes individually, not as part of a class action</li>
            <li>Exceptions: Either party may seek injunctive relief in court for intellectual property violations</li>
          </ul>
          <p className="mt-4"><strong>Venue:</strong> Any legal action must be brought in the courts of England/Gales.</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">12. MISCELLANEOUS</h3>
          <p><strong>Entire Agreement:</strong> These Terms, together with our Privacy Policy and other referenced policies, constitute the entire agreement between you and Gal Data Labs.</p>
          <p><strong>Severability:</strong> If any provision is found unenforceable, the remaining provisions remain in effect.</p>
          <p><strong>No Waiver:</strong> Our failure to enforce any right or provision does not constitute a waiver of that right.</p>
          <p><strong>Assignment:</strong> You may not assign these Terms. We may assign our rights and obligations to any party.</p>
          <p className="mt-4"><strong>Contact:</strong> For questions about these Terms, contact us at:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></li>
            <li>Support: <a href="mailto:support@galdata.jp" className="text-gal-pink hover:underline">support@galdata.jp</a></li>
          </ul>
          <p className="mt-8 italic">
            By using ギャルスカン, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;