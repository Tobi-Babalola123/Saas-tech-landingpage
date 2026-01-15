import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Sparkles,
  Zap,
  Shield,
  Layout,
  Database,
  Globe,
  Users,
  Palette,
  Lock,
  Cloud,
  RefreshCw,
  HeadphonesIcon,
  BookOpen,
  MessageCircle,
  ChevronDown,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="text-xl font-bold">NEXASITE</div>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Product
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Pricing
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Learn
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Templates
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Community
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-600 hover:text-gray-900">Sign In</button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Sign Up</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
          Build Websites with
          <br />
          the Power of AI
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
          AI-Powered Builder • Email-Optimized • SEO-friendly • Hosting Included • White-label CMS • No-code • Easy Pay
        </p>
        <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg">
          Get Started
        </Button>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
          <span className="font-medium">TRUSTED BY</span>
          <img src="/bbc-logo.png" alt="BBC" className="h-6 grayscale opacity-60" />
          <img src="/cnn-logo.png" alt="CNN" className="h-6 grayscale opacity-60" />
          <img src="/forbes-logo-generic.png" alt="Forbes" className="h-6 grayscale opacity-60" />
          <img src="/business-insider-logo.png" alt="Business Insider" className="h-6 grayscale opacity-60" />
        </div>
      </section>

      {/* Hero Image Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 p-8 md:p-16">
          <img
            src="/developer-with-neon-build-with-power-of-ai-text.jpg"
            alt="Build with the Power of AI"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center border-gray-200">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 mb-4">
              <Sparkles className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI-Powered Website Builder</h3>
            <p className="text-gray-600">Create stunning websites in seconds with our advanced AI technology</p>
          </Card>
          <Card className="p-8 text-center border-gray-200">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <Zap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Lightning Fast Performance</h3>
            <p className="text-gray-600">Optimized for speed and performance on all devices</p>
          </Card>
          <Card className="p-8 text-center border-gray-200">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Secure & Reliable</h3>
            <p className="text-gray-600">Enterprise-grade security with 99.9% uptime guarantee</p>
          </Card>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-y border-gray-200">
        <div className="flex flex-wrap items-center justify-center gap-12">
          <img src="/netlify-logo.png" alt="Netlify" className="h-8 grayscale opacity-50" />
          <img src="/slack-logo.png" alt="Slack" className="h-8 grayscale opacity-50" />
          <img src="/google-logo.png" alt="Google" className="h-8 grayscale opacity-50" />
          <img src="/zapier-logo.png" alt="Zapier" className="h-8 grayscale opacity-50" />
          <img src="/airtable-logo.png" alt="Airtable" className="h-8 grayscale opacity-50" />
          <img src="/mailchimp-logo.png" alt="Mailchimp" className="h-8 grayscale opacity-50" />
        </div>
      </section>

      {/* Prompt to Website Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-balance">
              Prompt to website, no debug, full creative
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Type in a prompt and watch the magic happen as AI generates a complete website instantly. No coding
              required, no debugging needed. Just pure creativity.
            </p>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started For Free</Button>
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h4 className="font-semibold mb-2">Generate copy</h4>
                <p className="text-sm text-gray-600">AI writes compelling content</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Create blog</h4>
                <p className="text-sm text-gray-600">Start blogging in seconds</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">SEO-friendly</h4>
                <p className="text-sm text-gray-600">Optimized for search engines</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/website-builder-mockup-with-mobile-and-desktop-vie.jpg"
              alt="Website Builder"
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* No-Code Website Builder */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <img
                src="/drag-and-drop-builder.png"
                alt="No-Code Builder"
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-balance">No-Code Website Builder</h2>
              <p className="text-lg text-gray-600 mb-8">
                Build professional websites without writing a single line of code. Our intuitive drag-and-drop interface
                makes website creation a breeze.
              </p>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started For Free</Button>
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <h4 className="font-semibold mb-2">Drag & Drop</h4>
                  <p className="text-sm text-gray-600">Intuitive visual editor</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">190+ Elements</h4>
                  <p className="text-sm text-gray-600">Pre-built components</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Fully Responsive</h4>
                  <p className="text-sm text-gray-600">Works on all devices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White-Label CMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-balance">White-Label CMS with an API</h2>
            <p className="text-lg text-gray-600 mb-8">
              Powerful headless CMS with REST API. Build your brand with our white-label solution and integrate with any
              platform.
            </p>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started For Free</Button>
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h4 className="font-semibold mb-2">Built-in CMS/Database</h4>
                <p className="text-sm text-gray-600">Manage your content</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">API to edit content</h4>
                <p className="text-sm text-gray-600">Integrate anywhere</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Multi-site capability</h4>
                <p className="text-sm text-gray-600">Manage multiple sites</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/cms-interface-with-api-documentation.jpg"
              alt="White-Label CMS"
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Airtable Data */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <img
                src="/airtable-integration-database-connection.jpg"
                alt="Airtable Data"
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-balance">Build with Airtable Data</h2>
              <p className="text-lg text-gray-600 mb-8">
                Connect your Airtable base and automatically generate dynamic websites. Your data, beautifully
                presented.
              </p>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started For Free</Button>
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <h4 className="font-semibold mb-2">Native Integration</h4>
                  <p className="text-sm text-gray-600">Connect seamlessly</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Real-time sync</h4>
                  <p className="text-sm text-gray-600">Always up to date</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Auto-generate pages</h4>
                  <p className="text-sm text-gray-600">From your data</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Happy Users Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join over 100k+ happy users from
            <br />
            3M+ countries
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-12 mt-12">
            <img src="/capterra-logo.png" alt="Capterra" className="h-10 grayscale opacity-60" />
            <img src="/generic-technology-review-logo.png" alt="G2" className="h-10 grayscale opacity-60" />
            <img src="/trustpilot-logo.png" alt="Trustpilot" className="h-10 grayscale opacity-60" />
            <img src="/product-hunt-logo.png" alt="Product Hunt" className="h-10 grayscale opacity-60" />
          </div>
        </div>
      </section>

      {/* Beautiful Designs Section */}
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Beautiful designs.
              <br />
              Endless possibilities
            </h2>
            <p className="text-indigo-200 text-lg">Choose from 300+ professionally designed templates</p>
          </div>

          {/* Template Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden bg-white shadow-lg">
                <img
                  src={`/website-template-.jpg?height=300&width=400&query=website+template+${i + 1}`}
                  alt={`Template ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No Maintenance Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">No Maintenance. More Freedom.</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Focus on your business while we handle the technical stuff. Automatic updates, security, and hosting
            included.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 border-gray-200">
            <Cloud className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Hosting Included (CDN)</h3>
            <p className="text-gray-600">Lightning-fast global content delivery network</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Lock className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Free SSL/HTTPS</h3>
            <p className="text-gray-600">Secure your site with free SSL certificates</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Database className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Unlimited Storage</h3>
            <p className="text-gray-600">Store as much content as you need</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <RefreshCw className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Automatic Integration & Updates</h3>
            <p className="text-gray-600">Always up-to-date with the latest features</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Globe className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Technology, design & SEO</h3>
            <p className="text-gray-600">Built-in best practices for success</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Shield className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">99.99% Uptime</h3>
            <p className="text-gray-600">Reliable hosting you can count on</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Users className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Advanced Integration</h3>
            <p className="text-gray-600">Connect with your favorite tools</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Layout className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional Support Mgmt</h3>
            <p className="text-gray-600">Expert help when you need it</p>
          </Card>
          <Card className="p-6 border-gray-200">
            <Palette className="w-10 h-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Global CDN</h3>
            <p className="text-gray-600">Fast loading times worldwide</p>
          </Card>
        </div>
      </section>

      {/* Affordable Pricing */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Affordable Pricing</h2>
          <p className="text-lg text-gray-600 mb-8">Start free, upgrade when you're ready</p>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8">View Pricing</Button>
        </div>
      </section>

      {/* Support Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Extended Guides, Live Support &<br />
            Community to help you
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center border-gray-200">
            <HeadphonesIcon className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Live Chat Support</h3>
            <p className="text-gray-600">Get instant help from our support team</p>
          </Card>
          <Card className="p-8 text-center border-gray-200">
            <BookOpen className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Comprehensive Guides</h3>
            <p className="text-gray-600">Step-by-step tutorials and documentation</p>
          </Card>
          <Card className="p-8 text-center border-gray-200">
            <MessageCircle className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Active Community</h3>
            <p className="text-gray-600">Connect with thousands of users</p>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Website Builder FAQs</h2>

          <div className="space-y-4">
            {[
              "What is a website builder?",
              "How can I create a website for free?",
              "Do I need coding skills to build a website?",
              "How much does it cost to build a website?",
              "What's the best free website builder?",
              "Which category does NEXASITE fall into: Open Source, Proprietary, or SaaS?",
            ].map((question, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-between hover:border-indigo-300 transition-colors cursor-pointer"
              >
                <span className="font-medium text-gray-900">{question}</span>
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 py-24 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Build a Website now with AI</h2>
          <p className="text-xl text-indigo-200 mb-8">
            Join thousands of creators who trust NEXASITE to bring their ideas to life
          </p>
          <Button size="lg" className="bg-white text-indigo-900 hover:bg-gray-100 px-8 py-6 text-lg">
            Get Started For Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-950 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="text-white text-xl font-bold mb-4">NEXASITE</div>
              <p className="text-sm">Build websites with the power of AI</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Legal
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-indigo-900 pt-8 text-sm text-center">
            <p>© 2026 NEXASITE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
