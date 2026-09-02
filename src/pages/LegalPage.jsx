import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'

export default function LegalPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'privacy'

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Service' },
    { id: 'shipping', label: 'Shipping & Delivery Policy' }
  ]

  const currentTabLabel = tabs.find((t) => t.id === activeTab)?.label || 'Legal'

  return (
    <PageShell py="py-6 sm:py-8 md:py-16">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/"
        backLabel="Back to Home"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Legal & Policies', href: '/legal' },
          { label: currentTabLabel }
        ]}
      />

      {/* Header */}
      <div className="mb-8 sm:mb-10 text-center max-w-2xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Transparency &amp; Trust</p>
        <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
          UrbanFit Policies
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#5d534f]">
          Last updated: August 2026. Compliant with IT Act and Consumer Protection Rules.
        </p>
      </div>

      {/* Tab bar */}
      <div className="mb-6 sm:mb-8 flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSearchParams({ tab: tab.id })}
            className={`rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] transition ${
              activeTab === tab.id
                ? 'bg-[#1c1713] text-white shadow-xs'
                : 'border border-[#efe4dc] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto rounded-[20px] sm:rounded-[28px] border border-[#efe4dc] bg-white p-5 sm:p-8 md:p-10 shadow-xs text-xs leading-6 text-[#4d4541] space-y-6">
        {activeTab === 'privacy' && (
          <div className="space-y-4">
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">1. Information We Collect</h2>
            <p>
              When you purchase or browse UrbanFit, we collect necessary personal data including your full name, shipping and billing address, email address, mobile number, and payment preference tokens.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">2. How We Use Your Data</h2>
            <p>
              Your data is utilized solely for order processing, logistics coordination via authorized courier partners (BlueDart, Delhivery), automated SMS tracking alerts, and customer service resolution. We never sell or lease your personal information to third-party advertisers.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">3. Payment &amp; Financial Security</h2>
            <p>
              UrbanFit does not store raw credit card numbers or UPI MPINs. All transactions are securely processed through RBI-compliant, 256-bit encrypted payment gateways with mandatory Two-Factor Authentication (OTP).
            </p>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="space-y-4">
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">1. Platform Agreement</h2>
            <p>
              By accessing UrbanFit (urbanfit.in) or placing an order, you agree to abide by these Terms of Service. Prices and availability of products are subject to change without prior notice.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">2. Product Representation</h2>
            <p>
              We strive to display garment colors, textures, and measurements as accurately as possible. Slight variations in shade may occur due to individual device display calibrations and natural fiber dye lots.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">3. Order Acceptance &amp; Cancellation</h2>
            <p>
              UrbanFit reserves the right to decline or cancel orders in situations involving suspected fraudulent transactions, pricing errors, or sudden stock shortages. Full immediate refunds are issued for cancelled orders.
            </p>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="space-y-4">
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">1. Delivery Timelines</h2>
            <p>
              Orders placed before 2:00 PM IST are processed and dispatched on the same business day. Delivery across major metro cities is completed within 3–5 business days. Non-metro and regional pin codes typically take 4–6 business days.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">2. Shipping Rates</h2>
            <p>
              Orders above ₹999 qualify for Free Express Shipping across India. For orders below ₹999, a flat delivery fee of ₹99 is added during checkout.
            </p>

            <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">3. Cash on Delivery (COD)</h2>
            <p>
              COD is supported across 18,000+ pin codes. Please ensure someone is available at the provided delivery address to receive the package and tender exact payment to the delivery partner.
            </p>
          </div>
        )}
      </div>
    </PageShell>
  )
}
