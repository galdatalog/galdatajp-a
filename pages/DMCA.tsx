import React from 'react';
import SectionTitle from '../components/SectionTitle';

const DMCA: React.FC = () => {
  return (
    <div className="bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english="DMCA & Copyright Policy" centered={true} />
        
        <div className="prose prose-stone mx-auto text-sm leading-relaxed">
          <p className="font-bold">Effective Date: January 30, 2026</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">OUR POSITION AS A SERVICE PROVIDER</h3>
          <p>
            Gal Data Labs operates ギャルスカン as a service provider under the Digital Millennium Copyright Act (DMCA) 17 U.S.C. § 512 and similar international laws.
          </p>
          
          <p className="mt-4"><strong>Key Points:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not host or distribute copyrighted magazines</li>
            <li>We do not provide content to users</li>
            <li>Users upload their own materials for personal translation</li>
            <li>We are a processing service, not a content provider</li>
          </ul>

          <p className="mt-4"><strong>We qualify for DMCA Safe Harbor protection because:</strong></p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>We do not have actual knowledge of infringing activity</li>
            <li>We do not receive financial benefit directly attributable to infringing activity</li>
            <li>We respond promptly to takedown notices</li>
            <li>We terminate repeat infringers</li>
          </ol>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">IF YOU ARE A COPYRIGHT OWNER</h3>
          <p>If you believe material on our service infringes your copyright, you may submit a takedown notice.</p>
          
          <p className="mt-4"><strong>Before You Submit:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Understand that users upload their own scans from personal collections</li>
            <li>We process content temporarily (48 hours) then delete it</li>
            <li>We do not distribute or store magazines</li>
            <li>Consider whether the use qualifies as fair use (personal, educational, transformative)</li>
          </ul>

          <p className="mt-4"><strong>How to Submit a Takedown Notice:</strong></p>
          <p>Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
          <p>Subject: "DMCA Takedown Notice"</p>
          
          <p className="mt-4"><strong>Required Information (17 U.S.C. § 512(c)(3)):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your contact information: Full legal name</li>
            <li>Mailing address</li>
            <li>Telephone number</li>
            <li>Email address</li>
            <li>Identification of copyrighted work: Description of the work you claim is infringed</li>
            <li>If multiple works, a representative list</li>
            <li>Copyright registration number (if applicable)</li>
            <li>Identification of infringing material: URL or description of where material appears on our service</li>
            <li>User account name (if known)</li>
            <li>Date/time of alleged infringement</li>
            <li>Sufficient detail for us to locate the material</li>
            <li>Statement of good faith belief: "I have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law."</li>
            <li>Statement of accuracy: "The information in this notification is accurate, and under penalty of perjury, I am the owner, or authorized to act on behalf of the owner, of an exclusive right that is allegedly infringed."</li>
            <li>Your signature: Physical or electronic signature</li>
            <li>Type your full legal name if submitting electronically</li>
          </ul>

          <p className="mt-4">
            <strong>Note:</strong> Misrepresenting that material is infringing may subject you to liability for damages under 17 U.S.C. § 512(f).
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">OUR RESPONSE PROCESS</h3>
          <p>Upon Receiving Valid Notice:</p>
          
          <p className="mt-4"><strong>Within 24-48 hours:</strong></p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>We will investigate the claim</li>
            <li>We will verify the notice contains required information</li>
            <li>If valid, we will remove or disable access to the material</li>
            <li>We will notify the user who uploaded the content</li>
            <li>We will document the complaint</li>
          </ol>

          <p className="mt-4"><strong>User Account Actions:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>First offense: Warning + content removal</li>
            <li>Second offense: Temporary suspension</li>
            <li>Three offenses: Permanent termination</li>
          </ul>

          <p className="mt-4">
            <strong>Repeat Infringer Policy:</strong> We maintain a list of users who receive multiple valid DMCA complaints. After three valid complaints, accounts are permanently terminated without refund.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">IF YOUR CONTENT WAS REMOVED (COUNTER-NOTICE)</h3>
          <p>
            If you believe your content was removed in error or you have authorization to use the material, you may submit a counter-notice. Counter-Notice Requirements (17 U.S.C. § 512(g)):
          </p>
          
          <p className="mt-4">Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
          <p>Subject: "DMCA Counter-Notice"</p>
          
          <p className="mt-4"><strong>Required Information:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your contact information: Full legal name</li>
            <li>Mailing address</li>
            <li>Telephone number</li>
            <li>Email address</li>
            <li>Username on our service</li>
            <li>Identification of removed material: Description of material that was removed</li>
            <li>Location where it appeared before removal</li>
            <li>Statement under penalty of perjury: "I swear, under penalty of perjury, that I have a good faith belief that the material was removed or disabled as a result of mistake or misidentification."</li>
            <li>Consent to jurisdiction: "I consent to the jurisdiction of Federal District Court for [your judicial district], and I will accept service of process from the person who provided the original DMCA notice or their agent."</li>
            <li>Your signature: Physical or electronic signature</li>
          </ul>

          <p className="mt-4"><strong>Counter-Notice Process:</strong></p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>We will forward your counter-notice to the original complainant</li>
            <li>They have 10-14 business days to file a court action</li>
            <li>If they do not file suit, we may restore your content</li>
            <li>If they file suit, the matter is between you and them</li>
          </ol>
          
          <p className="mt-4">
            <strong>Note:</strong> Filing a false counter-notice may subject you to liability.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">WHAT IS NOT A DMCA VIOLATION</h3>
          <p>These uses do NOT violate copyright on our platform:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Personal research: Translating pages you own for personal study</li>
            <li>Educational use: Using translations for academic research</li>
            <li>Fair use: Criticism, commentary, scholarship, or research</li>
            <li>Authorized use: You have permission from copyright holder</li>
            <li>Public domain: Materials where copyright has expired</li>
          </ul>
          <p className="mt-4">
            We are not the arbiter of fair use. If you believe your use is protected, you may file a counter-notice, but ultimately courts decide fair use questions.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">FALSE CLAIMS</h3>
          <p><strong>Warning:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Knowingly making false DMCA claims is perjury</li>
            <li>False claims may result in liability under 17 U.S.C. § 512(f)</li>
            <li>You may be liable for damages, attorney fees, and costs</li>
            <li>We may forward false claims to appropriate authorities</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">DESIGNATED DMCA AGENT</h3>
          <p>All DMCA notices and counter-notices must be sent to:</p>
          <p>Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
          <p>DMCA Agent: [Your Legal Name or Designated Agent] Gal Data Labs [Business Address] [City, State, ZIP]</p>
          <p>Phone: [Phone Number]</p>
          <p className="mt-4">We only accept notices sent to this address. Notices sent elsewhere may not be processed.</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">REPEAT INFRINGER POLICY</h3>
          <p>As required by DMCA, we maintain a policy for terminating repeat infringers.</p>
          
          <p className="mt-4"><strong>Our Process:</strong></p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>First valid complaint: Warning</li>
            <li>Second valid complaint: 30-day suspension</li>
            <li>Third valid complaint: Permanent termination</li>
          </ol>

          <p className="mt-4"><strong>"Valid Complaint" Means:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Properly formatted DMCA notice</li>
            <li>Good faith belief of infringement</li>
            <li>Not successfully counter-noticed</li>
            <li>Not determined to be fair use</li>
          </ul>

          <p className="mt-4"><strong>Termination:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Immediate account closure</li>
            <li>All credits forfeited (no refund)</li>
            <li>IP address may be blocked</li>
            <li>Cannot create new accounts</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">MODIFICATIONS</h3>
          <p>We may update this policy as needed. Changes will be posted with a new effective date.</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">QUESTIONS</h3>
          <p>For questions about this policy (not for submitting notices): Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
        </div>
      </div>
    </div>
  );
};

export default DMCA;