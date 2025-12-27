import { ArrowLeft } from 'lucide-react';

export const Terms = () => {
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
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
            Terms of Use
          </h1>
          <p className="text-gray-400 text-lg mb-12">Last Updated: {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>

          <div className="space-y-8">
            <section>
              <p className="text-gray-300 leading-relaxed">
                These Terms of Use ("Terms") govern your access to and use of Agentic RAG, an AI-powered research assistant platform including its website, applications, APIs, and related services (collectively, the "Platform" or "Services").
              </p>
              <p className="text-gray-300 leading-relaxed">
                By accessing or using the Platform, you agree to be bound by these Terms. If you do not agree, you must not access or use the Services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">1. Changes to Terms</h2>
              <p className="text-gray-300 leading-relaxed">
                We may revise these Terms at any time. Changes will be posted on the Platform, and the "Last Updated" date will be revised. Your continued use of the Platform following any update constitutes acceptance of the revised Terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">2. Description of Services</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Agentic RAG provides an AI-powered research assistant platform featuring:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li><strong>Multi-Agent AI System:</strong> Specialized Researcher and Writer agents that collaborate to provide comprehensive research responses</li>
                <li><strong>Real-time Web Search:</strong> Integration with Serper API for current, relevant information</li>
                <li><strong>Query Processing:</strong> Natural language understanding and intelligent response generation using CrewAI and LitServe</li>
                <li><strong>History Management:</strong> Storage and retrieval of your previous queries and responses</li>
                <li><strong>Export Functionality:</strong> Ability to export responses in JSON, Markdown, or plain text formats</li>
                <li><strong>REST API Access:</strong> FastAPI-powered endpoints for programmatic access (where applicable)</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                The Platform uses artificial intelligence and machine learning models to generate content. AI-generated outputs may be inaccurate, incomplete, biased, or unreliable. You are responsible for verifying all information before use.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                The form, features, algorithms, and functionality of the Services may change or be discontinued at any time without prior notice.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">3. Eligibility</h2>
              <p className="text-gray-300 leading-relaxed">
                You must be at least 18 years old and legally capable of entering into binding contracts to use the Platform. By using the Services, you represent that you meet this requirement.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">4. User Accounts</h2>
              <p className="text-gray-300 leading-relaxed">
                You are responsible for maintaining the security of any account credentials and for all activities occurring under your account. You must notify us immediately of any unauthorized use or security breach.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">5. Acceptable Use</h2>
              <p className="text-gray-300 leading-relaxed mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>Use the Services for any illegal, harmful, or unethical purpose</li>
                <li>Submit content that is defamatory, obscene, discriminatory, or violates privacy or intellectual property rights</li>
                <li>Upload data without lawful rights or necessary consents</li>
                <li>Use the Services for high-risk activities such as medical diagnosis, legal advice, or critical infrastructure without independent verification</li>
                <li>Attempt to bypass security controls, rate limits, or authentication mechanisms</li>
                <li>Reverse-engineer, decompile, or attempt to derive source code or underlying algorithms</li>
                <li>Resell, sublicense, or commercially exploit the Services without written permission</li>
                <li>Generate misleading, deceptive, or harmful content</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                We may suspend or terminate your access immediately for violation of these terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">6. User Content and Outputs</h2>
              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">User Content</h3>
              <p className="text-gray-300 leading-relaxed">
                "User Content" means any queries, text, data, or files you submit to the Platform. You retain ownership of your User Content.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                By submitting User Content, you grant us a limited, non-exclusive license to process, store, and analyze such content for the purposes of:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
                <li>Providing and improving the Services</li>
                <li>Generating AI responses to your queries</li>
                <li>Training and improving our AI models (unless you opt out)</li>
                <li>Analytics and research (in anonymized or aggregated form)</li>
              </ul>

              <h3 className="text-2xl font-semibold text-white mt-8 mb-4">Outputs</h3>
              <p className="text-gray-300 leading-relaxed">
                "Outputs" means AI-generated content produced by the Services in response to your queries. Outputs are licensed to you for personal or internal business use, subject to these Terms.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                <strong>Important:</strong> Outputs may not be unique and may be similar to content generated for other users. We do not guarantee accuracy, completeness, or reliability of Outputs. You are solely responsible for verifying and validating Outputs before use.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">7. Intellectual Property</h2>
              <p className="text-gray-300 leading-relaxed">
                All rights, title, and interest in the Platform, Services, algorithms, models, software, trademarks, and technology belong exclusively to us or our licensors. No rights are granted except as expressly stated in these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">8. Payments and Refunds</h2>
              <p className="text-gray-300 leading-relaxed">
                Certain features may be free; others may require payment. Payment terms will be clearly disclosed. All payments are non-refundable unless required by applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">9. Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                We process personal data in accordance with our Privacy Policy. By using the Platform, you acknowledge and consent to such processing.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">10. Third-Party Services</h2>
              <p className="text-gray-300 leading-relaxed">
                The Platform integrates with third-party services including Serper API for web search. We are not responsible for the availability, accuracy, or practices of third-party services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">11. Termination</h2>
              <p className="text-gray-300 leading-relaxed">
                We may suspend or terminate your access with or without cause or notice. Upon termination, your right to use the Services ceases immediately. We may retain data as required by law or for legitimate business purposes.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">12. Disclaimer</h2>
              <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-xl p-6 my-6">
                <p className="text-yellow-200 leading-relaxed font-medium">
                  THE PLATFORM AND SERVICES (INCLUDING AI OUTPUTS) ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTY OF ANY KIND—EXPRESS, IMPLIED, OR STATUTORY—INCLUDING WARRANTIES OF ACCURACY, FITNESS, NON-INFRINGEMENT, MERCHANTABILITY, OR ERROR-FREE OPERATION.
                </p>
                <p className="text-yellow-200 leading-relaxed font-medium mt-4">
                  AI OUTPUTS DO NOT CONSTITUTE PROFESSIONAL (LEGAL, MEDICAL, FINANCIAL, TECHNICAL, OR SCIENTIFIC) ADVICE AND MUST NOT BE USED WITHOUT INDEPENDENT VERIFICATION.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">13. Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR LOSS OF PROFITS, DATA, REVENUE, OR BUSINESS ARISING FROM YOUR USE OF THE SERVICES.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">14. Indemnification</h2>
              <p className="text-gray-300 leading-relaxed">
                You agree to defend, indemnify, and hold us harmless from any losses, liabilities, damages, or expenses arising from your use of the Services, your breach of these Terms, or your violation of any rights of others.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">15. Governing Law</h2>
              <p className="text-gray-300 leading-relaxed">
                These Terms are governed by the laws of your jurisdiction. Any disputes shall be resolved through good faith negotiation or appropriate legal channels.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mt-12 mb-6">16. Contact</h2>
              <p className="text-gray-300 leading-relaxed">
                For questions about these Terms, please contact us through our website.
              </p>
            </section>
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

