import { ArrowLeft, Shield } from 'lucide-react';

export const Privacy = () => {
  const handleBackToHome = () => {
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-2xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button 
              onClick={handleBackToHome}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <div className="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              Agentic RAG
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-invert prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-li:text-gray-300">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12 text-primary-400" />
            <h1 className="text-5xl font-black mb-0 bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
          </div>
          <p className="text-gray-400 text-lg mb-12">Last Updated: {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>

          <div className="space-y-8">
            <section>
              <p className="text-gray-300 leading-relaxed">
                This Privacy Policy describes how Agentic RAG ("we", "us", "our") collects, uses, stores, and protects your information when you use our AI-powered research assistant platform, including our website, applications, APIs, and related services (collectively, the "Platform" or "Services").
              </p>
              <p className="text-gray-300 leading-relaxed">
                We are committed to protecting your privacy and handling your data responsibly and transparently.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">1. Personal Data We Collect</h2>
              
              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">1.1 Data You Provide</h3>
              <p className="text-gray-300 leading-relaxed">When you use our Platform, you may provide:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
                <li><strong>Query Data:</strong> Research questions and inputs you submit to the AI system</li>
                <li><strong>Account Information:</strong> Email address, name, or other registration details (if accounts are implemented)</li>
                <li><strong>Feedback:</strong> Comments, ratings, or suggestions you provide</li>
              </ul>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">1.2 Data Collected Automatically</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Technical Data:</strong> IP address, browser type, device information, operating system</li>
                <li><strong>Usage Data:</strong> Pages visited, features used, session duration, interaction patterns</li>
                <li><strong>Cookies:</strong> Small data files used for functionality and analytics (see Section 10)</li>
              </ul>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">1.3 AI-Generated Data</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Query History:</strong> Your previous questions and AI-generated responses</li>
                <li><strong>Interaction Data:</strong> How you interact with AI outputs (exports, ratings)</li>
                <li><strong>Model Inputs/Outputs:</strong> Data used to generate responses via CrewAI and LitServe</li>
              </ul>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">1.4 Definition of Personal Data</h3>
              <p className="text-gray-300 leading-relaxed">
                "Personal data" means any information relating to an identifiable individual. It does not include anonymized or aggregated data that cannot identify you.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">2. How We Use Your Data</h2>
              <p className="text-gray-300 leading-relaxed mb-4">We use personal data to:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Provide Services:</strong> Process your queries, generate AI responses, maintain query history</li>
                <li><strong>Improve Platform:</strong> Analyze usage patterns, identify bugs, enhance features and performance</li>
                <li><strong>AI Model Training:</strong> Train, tune, and improve our AI and machine learning models (with opt-out available)</li>
                <li><strong>Security & Fraud Prevention:</strong> Detect abuse, prevent unauthorized access, protect infrastructure</li>
                <li><strong>Analytics & Research:</strong> Understand user behavior, perform benchmarking (in anonymized/aggregated form)</li>
                <li><strong>Communication:</strong> Send service updates, respond to support requests</li>
                <li><strong>Compliance:</strong> Meet legal obligations, respond to lawful requests</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">3. Lawful Basis for Processing</h2>
              <p className="text-gray-300 leading-relaxed">We process personal data based on:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
                <li><strong>Consent:</strong> When you voluntarily provide information or opt in to specific uses</li>
                <li><strong>Contract Performance:</strong> To provide the Services you request</li>
                <li><strong>Legitimate Interests:</strong> For security, analytics, service improvement, and business operations</li>
                <li><strong>Legal Compliance:</strong> When required by applicable laws or regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">4. User Responsibility</h2>
              <div className="bg-blue-900/20 border border-blue-600/30 rounded-xl p-6 my-6">
                <p className="text-blue-200 leading-relaxed font-medium">
                  <strong>Important:</strong> You are responsible for ensuring that any data you submit to the Platform:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-blue-200 mt-4">
                  <li>Does not violate privacy rights or data protection laws</li>
                  <li>Does not contain personal data of others without proper authorization</li>
                  <li>Does not include sensitive, confidential, or illegal content</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">5. AI Training & Model Improvement</h2>
              
              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">5.1 Use for AI Training</h3>
              <p className="text-gray-300 leading-relaxed">
                By default, your queries, interactions, and feedback may be used to train, evaluate, and improve our AI models powered by CrewAI, LitServe, and related technologies.
              </p>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">5.2 Privacy Safeguards</h3>
              <p className="text-gray-300 leading-relaxed">
                We take reasonable steps to avoid using data that directly identifies individuals for model training. Data used for training is typically anonymized or aggregated where possible.
              </p>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">5.3 Opt-Out Option</h3>
              <p className="text-gray-300 leading-relaxed">
                You may opt out of having your data used for AI model training by:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
                <li>Adjusting your account settings (if available)</li>
                <li>Contacting us with your request</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                Note: Opting out does not affect data already used for training. Anonymized or aggregated data may still be retained.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">6. Data Sharing & Disclosure</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                <strong>We do not sell your personal data.</strong> We share data only with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Service Providers:</strong> Cloud hosting, API services (CrewAI, LitServe, FastAPI infrastructure), analytics tools</li>
                <li><strong>Search Integration:</strong> Serper API for real-time web search functionality</li>
                <li><strong>Legal Authorities:</strong> When required by law, court order, or to protect legal rights</li>
                <li><strong>Business Transfers:</strong> In case of merger, acquisition, or asset sale (data will remain subject to this Policy)</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                All third-party processors operate under strict confidentiality and data protection agreements.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                We may share anonymized or aggregated data that does not identify individuals for research, analytics, or business purposes.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">7. Data Storage & International Transfers</h2>
              <p className="text-gray-300 leading-relaxed">
                Your data may be stored and processed in various locations depending on our infrastructure providers. We ensure adequate safeguards are in place for international data transfers in accordance with applicable data protection standards.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">8. Data Security</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We implement industry-standard security measures including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Encryption:</strong> Data encrypted in transit (HTTPS/TLS) and at rest where applicable</li>
                <li><strong>Access Controls:</strong> Restricted access to personal data on a need-to-know basis</li>
                <li><strong>Security Monitoring:</strong> Regular vulnerability assessments and security audits</li>
                <li><strong>Secure Infrastructure:</strong> FastAPI, Uvicorn, and modern security best practices</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                However, no system is 100% secure. You use the Services at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">9. Automated Decision-Making</h2>
              <p className="text-gray-300 leading-relaxed">
                Our AI system generates research responses based on your queries. These are informational outputs, not legally or professionally binding decisions. No significant decisions are made solely through automated processing without human oversight.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">10. Cookies & Tracking Technologies</h2>
              <p className="text-gray-300 leading-relaxed mb-4">We use cookies and similar technologies for:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Essential Cookies:</strong> Required for platform functionality (session management, security)</li>
                <li><strong>Analytics Cookies:</strong> To understand usage patterns and improve Services (optional, with consent)</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                You can manage cookie preferences through your browser settings. Disabling essential cookies may affect platform functionality.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">11. Data Retention</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We retain personal data for as long as necessary to provide Services and fulfill the purposes outlined in this Policy:
              </p>
              
              <div className="overflow-x-auto my-6">
                <table className="w-full border border-gray-700 rounded-lg overflow-hidden">
                  <thead className="bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-white font-semibold border-b border-gray-700">Data Category</th>
                      <th className="px-6 py-3 text-left text-white font-semibold border-b border-gray-700">Retention Period</th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-900/50">
                    <tr>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Query History</td>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Until deleted by you or account closure</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Account Data</td>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Until account deletion + up to 90 days</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Usage Logs</td>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">Up to 12 months</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">AI Training Data</td>
                      <td className="px-6 py-4 border-b border-gray-800 text-gray-300">As needed for model improvement (anonymized)</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-gray-300">Legal/Compliance</td>
                      <td className="px-6 py-4 text-gray-300">As required by law</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-300 leading-relaxed mt-4">
                Anonymized or aggregated data that cannot identify individuals may be retained indefinitely for analytics and research.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">12. Your Privacy Rights</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Depending on your jurisdiction, you may have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Correction:</strong> Request correction of inaccurate data</li>
                <li><strong>Deletion:</strong> Request deletion of your data (subject to legal exceptions)</li>
                <li><strong>Opt-Out:</strong> Withdraw consent or opt out of AI training use</li>
                <li><strong>Portability:</strong> Request your data in a structured, machine-readable format</li>
                <li><strong>Object:</strong> Object to certain processing activities</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                To exercise these rights, please contact us through the information provided in Section 16.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">13. Data Breach Notification</h2>
              <p className="text-gray-300 leading-relaxed">
                In the event of a data breach that affects your rights and freedoms, we will notify you and relevant authorities as required by applicable law without undue delay.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">14. Children's Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Our Services are not intended for individuals under 18 years of age. We do not knowingly collect data from children. If we become aware of such collection, we will delete it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">15. Changes to This Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                We may update this Privacy Policy periodically. Material changes will be communicated through the Platform or via email. Continued use after changes constitutes acceptance of the revised Policy.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">16. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed">
                For privacy questions, concerns, or to exercise your rights, please contact us through our website or reach out via the contact information provided.
              </p>
            </section>

            <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/30 rounded-xl p-6 my-8">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary-400" />
                Your Privacy Matters
              </h3>
              <p className="text-gray-300 leading-relaxed">
                We are committed to transparency and protecting your personal information. If you have any questions or concerns about this Privacy Policy or our data practices, please don't hesitate to reach out.
              </p>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-800">
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl font-semibold hover:shadow-xl hover:shadow-primary-500/30 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

