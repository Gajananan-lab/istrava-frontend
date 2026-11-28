import React from 'react';
import { FileText } from 'lucide-react';

interface TermsConditionsPageProps {
  onBack?: () => void;
}

export const TermsConditionsPage: React.FC<TermsConditionsPageProps> = () => {
  return (
    <section className="bg-[#F8FAFF] pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="rounded-3xl bg-white p-6 sm:p-10 lg:p-12 border border-[#E5E7EB] shadow-[0_12px_36px_rgb(18,30,56,0.06)]">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFF6E7] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F5A623] uppercase">
            <FileText className="h-3.5 w-3.5" />
            Legal &amp; Compliance
          </div>

          <h1 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#121E38]">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#5D6A85]">
            Last updated: November 28, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#5D6A85]">
            <p>
              Please read these terms and conditions carefully before using Our Service.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Interpretation and Definitions
            </h2>

            <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38]">
              Interpretation
            </h3>
            <p>
              The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
            </p>

            <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38]">
              Definitions
            </h3>
            <p>For the purposes of these Terms and Conditions:</p>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong className="text-[#121E38]">Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
              </li>
              <li>
                <strong className="text-[#121E38]">Country/State</strong> refers to: Alabama, United States
              </li>
              <li>
                <strong className="text-[#121E38]">Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in these Terms and Conditions) refers to Istrava LLC, 157 Private 1539 Rd Midland City, AL 36350 United States.
              </li>
              <li>
                <strong className="text-[#121E38]">Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.
              </li>
              <li>
                <strong className="text-[#121E38]">Service</strong> refers to the Website.
              </li>
              <li>
                <strong className="text-[#121E38]">Terms and Conditions</strong> (also referred to as &quot;Terms&quot;) means these Terms and Conditions, including any documents expressly incorporated by reference, which govern Your access to and use of the Service and form the entire agreement between You and the Company regarding the Service.
              </li>
              <li>
                <strong className="text-[#121E38]">Third-Party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third party that is displayed, included, made available, or linked to through the Service.
              </li>
              <li>
                <strong className="text-[#121E38]">Website</strong> refers to Istrava.net, accessible from{' '}
                <a
                  href="https://istrava.net/"
                  rel="external nofollow noopener noreferrer"
                  target="_blank"
                  className="font-semibold text-[#233876] underline hover:text-[#F5A623] transition-colors"
                >
                  https://istrava.net/
                </a>
              </li>
              <li>
                <strong className="text-[#121E38]">You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
              </li>
            </ul>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Acknowledgment
            </h2>
            <p>
              These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
            </p>
            <p>
              Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
            </p>
            <p>
              By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
            </p>
            <p>
              You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.
            </p>
            <p>
              Your access to and use of the Service is also subject to Our Privacy Policy, which describes how We collect, use, and disclose personal information. Please read Our Privacy Policy carefully before using Our Service.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Links to Other Websites
            </h2>
            <p>
              Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.
            </p>
            <p>
              The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such websites or services.
            </p>
            <p>
              We strongly advise You to read the terms and conditions and privacy policies of any third-party websites or services that You visit.
            </p>

            <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38]">
              Links from a Third-Party Social Media Service
            </h3>
            <p>
              The Service may display, include, make available, or link to content or services provided by a Third-Party Social Media Service. A Third-Party Social Media Service is not owned or controlled by the Company, and the Company does not endorse or assume responsibility for any Third-Party Social Media Service.
            </p>
            <p>
              You acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with Your access to or use of any Third-Party Social Media Service, including any content, goods, or services made available through them. Your use of any Third-Party Social Media Service is governed by that Third-Party Social Media Service&apos;s terms and privacy policies.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Termination
            </h2>
            <p>
              We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
            </p>
            <p>Upon termination, Your right to use the Service will cease immediately.</p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Limitation of Liability
            </h2>
            <p>
              Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven&apos;t purchased anything through the Service.
            </p>
            <p>
              To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of these Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.
            </p>
            <p>
              Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party&apos;s liability will be limited to the greatest extent permitted by law.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer
            </h2>
            <p>
              The Service is provided to You &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.
            </p>
            <p>
              Without limiting the foregoing, neither the Company nor any of the company&apos;s provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.
            </p>
            <p>
              Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Governing Law
            </h2>
            <p>
              The laws of the Country/State, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Disputes Resolution
            </h2>
            <p>
              If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              For European Union (EU) Users
            </h2>
            <p>
              If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              United States Legal Compliance
            </h2>
            <p>
              You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a &quot;terrorist supporting&quot; country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Severability and Waiver
            </h2>

            <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38]">
              Severability
            </h3>
            <p>
              If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
            </p>

            <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38]">
              Waiver
            </h3>
            <p>
              Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party&apos;s ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Translation Interpretation
            </h2>
            <p>
              These Terms and Conditions may have been translated if We have made them available to You on our Service. You agree that the original English text shall prevail in the case of a dispute.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Changes to These Terms and Conditions
            </h2>
            <p>
              We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
            </p>
            <p>
              By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the Service.
            </p>

            <h2 className="pt-4 font-display font-medium text-2xl sm:text-3xl text-[#121E38]">
              Contact Us
            </h2>
            <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
            <ul className="list-disc pl-5">
              <li>
                By email:{' '}
                <a
                  href="mailto:info@istrava.net"
                  className="font-semibold text-[#233876] underline hover:text-[#F5A623] transition-colors"
                >
                  info@istrava.net
                </a>
              </li>
            </ul>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB]">
              <div className="rounded-2xl bg-[#F8FAFF] p-5 border border-[#E5E7EB]">
                <div className="font-display font-semibold text-base text-[#121E38]">
                  USA Office
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#5D6A85] leading-relaxed">
                  157 Private 1539 Rd<br />
                  Midland City, AL 36350, USA
                </p>
                <p className="mt-2 text-xs sm:text-sm">
                  <span className="font-semibold text-[#121E38]">Phone: </span>
                  <a
                    href="tel:+13349840315"
                    className="font-medium text-[#233876] hover:text-[#F5A623] transition-colors"
                  >
                    +13349840315
                  </a>
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFF] p-5 border border-[#E5E7EB]">
                <div className="font-display font-semibold text-base text-[#121E38]">
                  SL Office
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#5D6A85] leading-relaxed">
                  291 Havelock Road, 06<br />
                  Colombo
                </p>
                <p className="mt-2 text-xs sm:text-sm">
                  <span className="font-semibold text-[#121E38]">Phone: </span>
                  <a
                    href="tel:+94771324319"
                    className="font-medium text-[#233876] hover:text-[#F5A623] transition-colors"
                  >
                    +94771324319
                  </a>
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

