import React from 'react';
import SectionTitle from '../components/SectionTitle';

const RefundPolicy: React.FC = () => {
  return (
    <div className="bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english="Refund Policy" centered={true} />
        
        <div className="prose prose-stone mx-auto text-sm leading-relaxed">
          <p className="font-bold">Effective Date: January 30, 2026</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">CREDIT PACKS (Current Offering)</h3>
          <p><strong>Digital Goods - Non-Refundable:</strong></p>
          <p>Credit packs are digital goods delivered instantly via unique redemption codes. Once delivered, they are non-refundable.</p>

          <p className="mt-4"><strong>Why:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Codes are delivered immediately upon purchase</li>
            <li>Credits never expire - you can use them anytime</li>
            <li>You can test the service free (3 scans/week) before purchasing</li>
            <li>Digital goods cannot be "returned"</li>
          </ul>

          <p className="mt-4"><strong>What You're Buying:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Translation processing credits</li>
            <li>Not physical goods that can be returned</li>
            <li>Not a subscription (see subscription policy below)</li>
          </ul>

          <p className="mt-4"><strong>Before You Buy:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Use the free tier (3 scans/week) to test the service</li>
            <li>Review sample translations</li>
            <li>Understand that AI translation may have limitations</li>
            <li>Read our Terms of Service</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">EXCEPTIONS (We'll Work With You)</h3>
          <p><strong>Technical Issues:</strong> We will issue refunds or credit extensions if:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Service is completely down: If ギャルスカン is unavailable for 24+ hours</li>
            <li>We'll extend credits or refund at your choice</li>
            <li>Tool doesn't work as described: If core functionality fails (can't upload, can't translate)</li>
            <li>Must report within 7 days of purchase</li>
            <li>We'll troubleshoot first, refund if truly broken</li>
            <li>Duplicate purchase: Accidentally bought the same pack twice</li>
            <li>Must report within 48 hours</li>
            <li>We'll refund the duplicate</li>
            <li>Unauthorized purchase: Someone used your payment method without permission</li>
            <li>Must report within 7 days</li>
            <li>Requires verification</li>
          </ul>

          <p className="mt-4"><strong>How to Request Exception:</strong> Email: <a href="mailto:support@galdatalabs.com" className="text-gal-pink hover:underline">support@galdatalabs.com</a> Subject: "Refund Request - [Your Email]" Include:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Purchase date and receipt</li>
            <li>Reason for request</li>
            <li>Description of issue (if technical)</li>
            <li>Screenshots (if applicable)</li>
          </ul>
          <p className="mt-4"><strong>Response Time:</strong> Within 48 hours</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">UNUSED CREDITS</h3>
          <p><strong>No Refunds for Unused Credits:</strong> Credits are like prepaid phone minutes:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You can use them anytime (they never expire)</li>
            <li>You bought them at a discounted rate</li>
            <li>Unused = your choice to not use them</li>
          </ul>

          <p className="mt-4"><strong>Instead:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Save them for future use (no expiration)</li>
            <li>Use them slowly over months/years</li>
            <li>They're always available when you need them</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">SUBSCRIPTIONS (Phase 2 - Future)</h3>
          <p>When we launch subscriptions, this policy applies:</p>

          <p className="mt-4"><strong>Cancel Anytime:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>No cancellation fees</li>
            <li>Cancel from your account settings</li>
            <li>Takes effect at end of current billing period</li>
          </ul>

          <p className="mt-4"><strong>No Partial Refunds:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>If you cancel mid-month, no refund for unused time</li>
            <li>Access continues until billing period ends</li>
            <li>Monthly subscriptions billed monthly</li>
            <li>Annual subscriptions billed annually</li>
          </ul>

          <p className="mt-4"><strong>Downgrade Option:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Instead of canceling, downgrade to lower tier</li>
            <li>Takes effect at next billing cycle</li>
            <li>Better than canceling if you still want some access</li>
          </ul>

          <p className="mt-4"><strong>Trial Periods:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>If we offer a trial, terms will be clearly stated</li>
            <li>Cancel before trial ends = no charge</li>
            <li>After trial starts, standard refund policy applies</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">CHARGEBACKS</h3>
          <p><strong>Please Contact Us First:</strong> If you dispute a charge with your bank/credit card (chargeback):</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your account will be immediately suspended</li>
            <li>We will provide purchase records to the payment processor</li>
            <li>If chargeback is found invalid, you may be permanently banned</li>
            <li>You'll still owe the original amount plus chargeback fees</li>
          </ul>

          <p className="mt-4"><strong>Instead:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Contact us first: <a href="mailto:support@galdatalabs.com" className="text-gal-pink hover:underline">support@galdatalabs.com</a></li>
            <li>We respond within 48 hours</li>
            <li>Most issues can be resolved quickly</li>
            <li>Saves you chargeback fees and hassle</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">SPECIAL CIRCUMSTANCES</h3>
          <p><strong>Account Termination:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>If we terminate your account for Terms of Service violations</li>
            <li>No refunds issued</li>
            <li>All credits forfeited</li>
            <li>This includes ban for copyright infringement, abuse, etc.</li>
          </ul>

          <p className="mt-4"><strong>Service Discontinuation:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>If we shut down ギャルスカン entirely (we don't plan to)</li>
            <li>We'll provide 90 days notice</li>
            <li>Unused credits refunded at purchase price</li>
            <li>Or use them during the 90-day wind-down period</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">CONTACT US</h3>
          <p><strong>For refund requests or questions:</strong></p>
          <p>Email: <a href="mailto:support@galdatalabs.com" className="text-gal-pink hover:underline">support@galdatalabs.com</a> Subject: "Refund Request"</p>

          <p className="mt-4"><strong>Please include:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your account email</li>
            <li>Purchase receipt or transaction ID</li>
            <li>Reason for request</li>
            <li>Any supporting documentation</li>
          </ul>

          <p className="mt-4">Response time: 24-48 hours</p>
          <p>Processing time: 5-10 business days if approved</p>

          <p className="mt-8 italic">
            This policy is part of our Terms of Service. By purchasing, you agree to these terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;