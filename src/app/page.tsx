import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-slate-900">Lendra AI</div>
            <div className="flex space-x-6">
              <Link href="/apply" className="text-slate-600 hover:text-slate-900 text-sm font-medium">Apply</Link>
              <Link href="/dashboard" className="text-slate-600 hover:text-slate-900 text-sm font-medium">Dashboard</Link>
              <Link href="/login" className="bg-slate-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-slate-800">Login</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Private Money Lending
            <span className="block text-slate-600 mt-2">Made Simple</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Connect with vetted private lenders for your real estate investments. 
            Fast approvals, competitive rates, and AI-powered document review.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/apply" className="bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
              Apply for Funding
            </Link>
            <Link href="/login" className="bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-lg font-semibold hover:bg-slate-50 transition-colors">
              Lender Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl font-bold text-slate-900">$500M+</div>
              <div className="text-slate-600 mt-2">Total Funded</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-slate-900">2,500+</div>
              <div className="text-slate-600 mt-2">Projects Completed</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-slate-900">7 Days</div>
              <div className="text-slate-600 mt-2">Average Close Time</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-slate-900">98%</div>
              <div className="text-slate-600 mt-2">Approval Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600">Three simple steps to funding</p>
          </div>
          <div className="grid grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Submit Application</h3>
              <p className="text-slate-600">Upload your documents and property details in minutes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">AI Review</h3>
              <p className="text-slate-600">Our AI analyzes your application and matches you with lenders</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Get Funded</h3>
              <p className="text-slate-600">Receive competitive offers and close quickly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Types */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Loan Types</h2>
            <p className="text-xl text-slate-600">Financing for every real estate strategy</p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Fix & Flip</h3>
              <ul className="space-y-3 mb-6 text-slate-600">
                <li>✓ Purchase + Rehab financing</li>
                <li>✓ Up to 90% ARV</li>
                <li>✓ 6-18 month terms</li>
                <li>✓ Fast closings (7-14 days)</li>
              </ul>
              <Link href="/apply?type=fix-flip" className="text-slate-900 font-semibold hover:underline">
                Learn More →
              </Link>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Multifamily</h3>
              <ul className="space-y-3 mb-6 text-slate-600">
                <li>✓ Ground-up construction</li>
                <li>✓ Value-add acquisitions</li>
                <li>✓ 12-36 month terms</li>
                <li>✓ Competitive rates</li>
              </ul>
              <Link href="/apply?type=multifamily" className="text-slate-900 font-semibold hover:underline">
                Learn More →
              </Link>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Wholesale</h3>
              <ul className="space-y-3 mb-6 text-slate-600">
                <li>✓ Quick acquisition funding</li>
                <li>✓ Assignment-friendly</li>
                <li>✓ 30-90 day terms</li>
                <li>✓ Proof of funds letters</li>
              </ul>
              <Link href="/apply?type=wholesale" className="text-slate-900 font-semibold hover:underline">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-slate-600 mb-10">
            Join thousands of investors who trust Lendra AI for their financing needs.
          </p>
          <Link href="/apply" className="bg-slate-900 text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-slate-800 transition-colors">
            Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
}
