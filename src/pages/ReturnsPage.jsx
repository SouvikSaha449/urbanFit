import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import ReturnStepsGuide from '../components/returns/ReturnStepsGuide'
import ReturnRequestForm from '../components/returns/ReturnRequestForm'

export default function ReturnsPage() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('id') || ''

  return (
    <PageShell py="py-6 sm:py-8 md:py-16">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/profile?tab=orders"
        backLabel="Back to Orders"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Account', href: '/profile' },
          { label: 'Returns & Exchanges' }
        ]}
      />

      {/* Header */}
      <div className="mb-8 sm:mb-12 text-center max-w-2xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">30-Day Hassle-Free Policy</p>
        <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
          Returns &amp; Exchanges
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#5d534f]">
          We want you to love your UrbanFit garments. If the fit isn&apos;t flawless, exchange or return it with zero friction.
        </p>
      </div>

      <ReturnStepsGuide />
      <ReturnRequestForm initialOrderId={orderId} />
    </PageShell>
  )
}
