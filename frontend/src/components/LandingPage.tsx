import {
  ArrowRight,
  Bot,
  CheckCircle,
  Code,
  FileText,
  GitBranch,
  Globe,
  Menu,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  X,
  Zap
} from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-secondary-500/20 rounded-full blur-[120px] animate-float-slower" />
        <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] bg-purple-500/10 rounded-full blur-[120px] animate-float-medium" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-2xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <Bot className="w-10 h-10 text-primary-400 group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-primary-500 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 via-purple-400 to-secondary-400 bg-clip-text text-transparent">
                  Agentic RAG
                </div>
                <div className="text-xs text-gray-500 font-medium tracking-wide">AI RESEARCH ASSISTANT</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-white transition-colors font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-300 hover:text-white transition-colors font-medium">
                How it Works
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition-colors font-medium">
                Pricing
              </button>
              <button
                onClick={onGetStarted}
                className="group relative px-6 py-3 bg-gradient-to-r from-primary-500 via-purple-500 to-secondary-500 rounded-xl font-semibold overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-6 space-y-4 border-t border-gray-800/50">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium">
                How it Works
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium">
                Pricing
              </button>
              <button
                onClick={onGetStarted}
                className="block w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl font-semibold text-center"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="relative max-w-7xl mx-auto w-full">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full mb-8 group hover:border-primary-500/50 transition-all">
              <Sparkles className="w-4 h-4 text-primary-400 animate-pulse" />
              <span className="text-sm font-medium text-primary-300">Powered by Multi-Agent AI • CrewAI + LitServe</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
              <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-2">
                Research Faster.
              </span>
              <span className="block bg-gradient-to-r from-primary-400 via-purple-400 to-secondary-400 bg-clip-text text-transparent">
                Think Smarter.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
              Multi-agent AI system that researches, analyzes, and generates comprehensive answers in seconds.
              <span className="block mt-2 text-gray-500">100% private. Blazingly fast. Production-ready.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={onGetStarted}
                className="group relative px-8 py-5 bg-gradient-to-r from-primary-500 via-purple-500 to-secondary-500 rounded-2xl font-bold text-lg overflow-hidden shadow-2xl shadow-primary-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center justify-center gap-3">
                  <Rocket className="w-5 h-5" />
                  Start Building Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="px-8 py-5 bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all"
              >
                See How It Works
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-400 text-lg">
                Trusted by <span className="text-white font-bold">10,000+</span> developers and researchers
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                  <div className="text-sm text-gray-500 font-medium">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">&lt;2s</div>
                  <div className="text-sm text-gray-500 font-medium">Response Time</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">100%</div>
                  <div className="text-sm text-gray-500 font-medium">Private</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-y border-gray-800/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <p className="text-center text-gray-400 mb-12 font-medium text-lg">Built with industry-leading technologies</p>
          
          {/* Infinite Scroll Container */}
          <div className="relative overflow-hidden">
            {/* Gradient Overlays - Extended to edges */}
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-gradient-to-r from-gray-950 via-gray-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-gray-950 via-gray-950 to-transparent z-10 pointer-events-none" />
            
            <div className="flex animate-scroll gap-6">
              {/* First set */}
              {[
                { name: 'CrewAI', color: 'from-purple-500 to-pink-500', glow: 'shadow-purple-500/50' },
                { name: 'LitServe', color: 'from-blue-500 to-cyan-500', glow: 'shadow-blue-500/50' },
                { name: 'FastAPI', color: 'from-green-500 to-emerald-500', glow: 'shadow-green-500/50' },
                { name: 'React', color: 'from-cyan-500 to-blue-500', glow: 'shadow-cyan-500/50' },
                { name: 'TypeScript', color: 'from-blue-600 to-blue-400', glow: 'shadow-blue-500/50' },
                { name: 'Vite', color: 'from-purple-600 to-yellow-400', glow: 'shadow-purple-500/50' },
                { name: 'Tailwind CSS', color: 'from-cyan-400 to-blue-600', glow: 'shadow-cyan-500/50' },
                { name: 'Pydantic', color: 'from-pink-500 to-rose-500', glow: 'shadow-pink-500/50' },
                { name: 'Python', color: 'from-yellow-500 to-blue-500', glow: 'shadow-yellow-500/50' },
                { name: 'Uvicorn', color: 'from-emerald-500 to-teal-500', glow: 'shadow-emerald-500/50' },
                { name: 'Axios', color: 'from-indigo-500 to-purple-600', glow: 'shadow-indigo-500/50' },
                { name: 'Serper API', color: 'from-orange-500 to-red-500', glow: 'shadow-orange-500/50' }
              ].map((tech, i) => (
                <div key={`set1-${i}`} className="flex-shrink-0">
                  <div className={`relative h-24 w-56 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center border border-white/10 hover:scale-105 transition-transform shadow-xl ${tech.glow}`}>
                    <div className="absolute inset-0 bg-black/40 rounded-2xl" />
                    <span className="relative text-white font-bold text-xl z-10">{tech.name}</span>
                  </div>
                </div>
              ))}
              
              {/* Duplicate set for seamless loop */}
              {[
                { name: 'CrewAI', color: 'from-purple-500 to-pink-500', glow: 'shadow-purple-500/50' },
                { name: 'LitServe', color: 'from-blue-500 to-cyan-500', glow: 'shadow-blue-500/50' },
                { name: 'FastAPI', color: 'from-green-500 to-emerald-500', glow: 'shadow-green-500/50' },
                { name: 'React', color: 'from-cyan-500 to-blue-500', glow: 'shadow-cyan-500/50' },
                { name: 'TypeScript', color: 'from-blue-600 to-blue-400', glow: 'shadow-blue-500/50' },
                { name: 'Vite', color: 'from-purple-600 to-yellow-400', glow: 'shadow-purple-500/50' },
                { name: 'Tailwind CSS', color: 'from-cyan-400 to-blue-600', glow: 'shadow-cyan-500/50' },
                { name: 'Pydantic', color: 'from-pink-500 to-rose-500', glow: 'shadow-pink-500/50' },
                { name: 'Python', color: 'from-yellow-500 to-blue-500', glow: 'shadow-yellow-500/50' },
                { name: 'Uvicorn', color: 'from-emerald-500 to-teal-500', glow: 'shadow-emerald-500/50' },
                { name: 'Axios', color: 'from-indigo-500 to-purple-600', glow: 'shadow-indigo-500/50' },
                { name: 'Serper API', color: 'from-orange-500 to-red-500', glow: 'shadow-orange-500/50' }
              ].map((tech, i) => (
                <div key={`set2-${i}`} className="flex-shrink-0">
                  <div className={`relative h-24 w-56 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center border border-white/10 hover:scale-105 transition-transform shadow-xl ${tech.glow}`}>
                    <div className="absolute inset-0 bg-black/40 rounded-2xl" />
                    <span className="relative text-white font-bold text-xl z-10">{tech.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Everything You Need.
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                Nothing You Don't.
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Production-ready AI research platform with enterprise-grade features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <GitBranch className="w-8 h-8" />,
                title: 'Multi-Agent Collaboration',
                description: 'Specialized Researcher and Writer agents work together, ensuring comprehensive and accurate responses',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: '100% Private & Secure',
                description: 'Run completely locally with Ollama. Your data never leaves your infrastructure. Zero compromises.',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Lightning Fast',
                description: 'LitServe + FastAPI architecture delivers sub-2-second responses. Built for production scale.',
                gradient: 'from-yellow-500 to-orange-500'
              },
              {
                icon: <Code className="w-8 h-8" />,
                title: 'Developer First',
                description: 'REST API, TypeScript SDK, auto-generated docs. Integration takes minutes, not days.',
                gradient: 'from-green-500 to-emerald-500'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Real-time Web Search',
                description: 'Powered by Serper API for up-to-the-minute information. Always current, always relevant.',
                gradient: 'from-indigo-500 to-purple-500'
              },
              {
                icon: <FileText className="w-8 h-8" />,
                title: 'Export Anywhere',
                description: 'JSON, Markdown, plain text. Perfect for docs, reports, and integrations with your workflow.',
                gradient: 'from-pink-500 to-rose-500'
              }
            ].map((feature, i) => (
              <div
                key={i}
                className="group relative p-8 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl hover:border-gray-600 hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`inline-flex p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-gray-900/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="text-white">Simple Yet Powerful</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get comprehensive answers in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-28 left-0 right-0 h-1 bg-gradient-to-r from-primary-500/0 via-primary-500/50 to-primary-500/0" />

            {[
              {
                step: '01',
                icon: <Target className="w-10 h-10" />,
                title: 'Ask Your Question',
                description: 'Natural language input. No special syntax. Just ask what you need to know.',
                color: 'from-primary-500 to-purple-500'
              },
              {
                step: '02',
                icon: <Search className="w-10 h-10" />,
                title: 'AI Agents Research',
                description: 'Multi-agent system searches, analyzes, and synthesizes information from multiple sources.',
                color: 'from-purple-500 to-secondary-500'
              },
              {
                step: '03',
                icon: <TrendingUp className="w-10 h-10" />,
                title: 'Get Your Answer',
                description: 'Comprehensive, well-structured response delivered in seconds. Export or share instantly.',
                color: 'from-secondary-500 to-pink-500'
              }
            ].map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="relative inline-flex mb-8">
                  <div className={`relative w-32 h-32 bg-gradient-to-br ${step.color} rounded-3xl flex flex-col items-center justify-center shadow-2xl`}>
                    <div className="mb-2">{step.icon}</div>
                    <span className="text-2xl font-black">{step.step}</span>
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl blur-2xl opacity-50 -z-10`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-lg">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                Simple Pricing
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Start free, scale as you grow. Always transparent.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 'Free',
                period: 'forever',
                description: 'Perfect for individuals',
                features: [
                  '100 queries/month',
                  'Basic AI models',
                  'Export to JSON/MD/TXT',
                  'Community support',
                  'Open source'
                ],
                cta: 'Start Free',
                popular: false
              },
              {
                name: 'Pro',
                price: '$29',
                period: '/month',
                description: 'For professionals',
                features: [
                  'Unlimited queries',
                  'Advanced AI models',
                  'Priority processing',
                  'Email support',
                  'API access',
                  'Team collaboration',
                  'Custom integrations'
                ],
                cta: 'Start Trial',
                popular: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                description: 'For organizations',
                features: [
                  'Everything in Pro',
                  'Dedicated infrastructure',
                  'Custom models',
                  'SLA guarantee',
                  '24/7 support',
                  'On-premise deployment',
                  'Custom contract'
                ],
                cta: 'Contact Sales',
                popular: false
              }
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative p-10 rounded-3xl transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-primary-500/20 to-secondary-500/20 border-2 border-primary-500/50 shadow-2xl shadow-primary-500/30 scale-105'
                    : 'bg-gradient-to-b from-gray-800/30 to-gray-900/30 border border-gray-700/50 hover:border-gray-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4 text-white">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-6xl font-black text-white">{plan.price}</span>
                    {plan.period && <span className="text-gray-400 text-xl">{plan.period}</span>}
                  </div>
                  <p className="text-gray-400">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0 mt-1" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onGetStarted}
                  className={`block w-full py-4 rounded-2xl font-bold text-lg transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 hover:shadow-2xl hover:shadow-primary-500/50 hover:-translate-y-1'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 mt-12 text-lg">
            14-day money-back guarantee • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-secondary-500/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            <span className="bg-gradient-to-r from-white via-primary-200 to-white bg-clip-text text-transparent">
              Ready to Transform
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              Your Research Workflow?
            </span>
          </h2>
          <p className="text-2xl text-gray-400 mb-12">
            Join thousands who are already saving hours every day
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onGetStarted}
              className="group relative px-10 py-5 bg-gradient-to-r from-primary-500 via-purple-500 to-secondary-500 rounded-2xl font-bold text-xl overflow-hidden shadow-2xl shadow-primary-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center gap-3">
                <Rocket className="w-6 h-6" />
                Start Free Trial
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
          <p className="text-gray-500 mt-8 text-lg">No credit card • 100% free to start • Upgrade anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <Bot className="w-8 h-8 text-primary-400" />
                <div className="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                  Agentic RAG
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                AI-powered research assistant for the modern knowledge worker.
              </p>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-3 text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How it Works</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors">Pricing</button></li>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <button 
                    onClick={() => {
                      window.history.pushState({}, '', '/privacy');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      window.history.pushState({}, '', '/terms');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500">
            © 2025 Agentic RAG by Apex Neural. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="https://github.com/apexneuralecosystems" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              {/* <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Discord</a> */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
