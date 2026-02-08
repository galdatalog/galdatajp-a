import React from 'react';
import SectionTitle from '../components/SectionTitle';

const AcceptableUsePolicy: React.FC = () => {
  return (
    <div className="bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english="Acceptable Use Policy" centered={true} />
        
        <div className="prose prose-stone mx-auto text-sm leading-relaxed">
          <p className="font-bold">Effective Date: January 30, 2026</p>
          <p>
            This Acceptable Use Policy governs your use of ギャルスカン. Violations may result in account suspension or termination.
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">PROHIBITED CONTENT</h3>
          <p><strong>You May Not Upload:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Content you don't own or have rights to</li>
            <li>Current, commercially available magazines (reserved for official partnerships)</li>
            <li>Illegal content (child exploitation, terrorist material, etc.)</li>
            <li>Content that violates others' privacy</li>
            <li>Malicious files (viruses, malware)</li>
            <li>Excessively large files intended to abuse service</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">PROHIBITED ACTIVITIES</h3>
          <p><strong>You May Not:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Use automated tools, bots, or scripts to abuse the service</li>
            <li>Attempt to circumvent usage limits or access controls</li>
            <li>Share or resell your account access</li>
            <li>Mass redistribute translations commercially</li>
            <li>Reverse engineer or copy our technology</li>
            <li>Scrape or harvest data from the platform</li>
            <li>Interfere with service operation or other users</li>
            <li>Impersonate others or create fake accounts</li>
            <li>Harass, threaten, or abuse other users or staff</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">PROHIBITED BUSINESS USE</h3>
          <p><strong>Without Permission, You May Not:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Resell translations as a business service</li>
            <li>Incorporate our API into your product</li>
            <li>Use translations for commercial publications</li>
            <li>Build a competing service using our data</li>
            <li>License translations to third parties</li>
          </ul>

          <p className="mt-4">
            If you want commercial use, contact: <a href="mailto:support@galdatala.jp" className="text-gal-pink hover:underline">support@galdatala.jp</a>
          </p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">CONSEQUENCES</h3>
          <p><strong>First Offense:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Warning email</li>
            <li>Content removed (if applicable)</li>
            <li>Account flagged</li>
          </ul>

          <p className="mt-4"><strong>Second Offense:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>30-day account suspension</li>
            <li>All violations documented</li>
            <li>Final warning issued</li>
          </ul>

          <p className="mt-4"><strong>Third Offense / Serious Violations:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Permanent account termination</li>
            <li>Credits forfeited (no refund)</li>
            <li>IP address may be blocked</li>
            <li>Legal action if necessary (fraud, hacking, etc.)</li>
          </ul>

          <p className="mt-4"><strong>Immediate Termination (No Warning):</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Uploading illegal content</li>
            <li>Hacking or security violations</li>
            <li>Harassment or threats</li>
            <li>Intentional service disruption</li>
            <li>Repeat copyright infringement (3 DMCA strikes)</li>
          </ul>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">REPORTING VIOLATIONS</h3>
          <p>If you see prohibited activity:</p>
          <p>Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
          
          <p className="mt-4">Include:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Description of violation</li>
            <li>Username or URL (if applicable)</li>
            <li>Screenshots or evidence</li>
            <li>Date/time of occurrence</li>
          </ul>
          
          <p className="mt-4">We investigate all reports within 48 hours.</p>

          <h3 className="text-gal-pink font-bold uppercase tracking-widest text-xs mt-8 mb-4">QUESTIONS</h3>
          <p>Email: <a href="mailto:legal@galdatalabs.com" className="text-gal-pink hover:underline">legal@galdatalabs.com</a></p>
        </div>
      </div>
    </div>
  );
};

export default AcceptableUsePolicy;