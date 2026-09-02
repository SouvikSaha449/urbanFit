import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import FAQAccordionItem from '../components/faq/FAQAccordionItem'
import FAQCategoryFilter from '../components/faq/FAQCategoryFilter'

const FAQ_DATA = [
  {
    category: 'Shipping & Delivery',
    q: 'How long will it take for my order to arrive?',
    a: 'Standard delivery takes 3–5 business days across major Indian metros (Bengaluru, Mumbai, Delhi-NCR, Hyderabad, Chennai, Kolkata). For other regional pin codes, delivery typically takes 4–6 business days.'
  },
  {
    category: 'Shipping & Delivery',
    q: 'Is free shipping available on all orders?',
    a: 'We offer Free Express Delivery on all orders above ₹999 across India. For orders below ₹999, a nominal standard shipping fee of ₹99 applies.'
  },
  {
    category: 'Shipping & Delivery',
    q: 'How can I track my shipment?',
    a: 'Once your order is dispatched, you will receive an SMS and email with your BlueDart / Delhivery tracking ID. You can also track your shipment anytime on our Track Order page.'
  },
  {
    category: 'Returns & Refunds',
    q: 'What is the UrbanFit return & exchange policy?',
    a: 'We provide a 30-day hassle-free return and exchange policy from the date of delivery. Items must be in their original condition with all tags and labels intact.'
  },
  {
    category: 'Returns & Refunds',
    q: 'How does doorstep pickup work for returns?',
    a: 'When you initiate a return, our courier partner will arrange a doorstep pickup within 24–48 hours. No printing of labels is required — our courier handles the packaging.'
  },
  {
    category: 'Returns & Refunds',
    q: 'When will I receive my refund?',
    a: 'Refunds for prepaid orders (UPI, Card, NetBanking) are credited back to the original source within 3–5 business days after pickup verification. For Cash on Delivery (COD) orders, refunds are transferred instantly to your verified UPI ID or bank account.'
  },
  {
    category: 'Sizing & Fit',
    q: 'How do I choose the right size?',
    a: 'Every product page features a detailed Size Guide with chest, waist, and length measurements in centimeters. If you are between sizes, we generally recommend choosing the larger size for a relaxed, breathable drape.'
  },
  {
    category: 'Sizing & Fit',
    q: 'Do your garments shrink after washing?',
    a: 'All our cotton and linen fabrics are pre-washed and pre-shrunk during manufacturing. We recommend gentle cold machine wash or hand wash to preserve fabric integrity.'
  },
  {
    category: 'Payments & COD',
    q: 'What payment methods do you accept?',
    a: 'We accept all major payment methods across India: UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, MasterCard, RuPay), NetBanking, and Cash on Delivery (COD).'
  },
  {
    category: 'Payments & COD',
    q: 'Is Cash on Delivery available for all pin codes?',
    a: 'Yes, Cash on Delivery is available across 18,000+ pin codes in India with no extra COD surcharge.'
  }
]

const CATEGORIES = ['All', 'Shipping & Delivery', 'Returns & Refunds', 'Sizing & Fit', 'Payments & COD']

export default function FAQPage() {
  const [selectedCat, setSelectedCat] = useState('All')
  const [search, setSearch] = useState('')
  const [openIndex, setOpenIndex] = useState(0)

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchCat = selectedCat === 'All' || item.category === selectedCat
      const matchSearch =
        !search.trim() ||
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [selectedCat, search])

  return (
    <PageShell py="py-6 sm:py-8 md:py-16">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/profile"
        backLabel="Back to Account"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Help & FAQs' }
        ]}
      />

      {/* Header */}
      <div className="mb-8 sm:mb-10 text-center max-w-2xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Frequently Asked Questions</p>
        <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
          Help &amp; Customer Guide
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#5d534f]">
          Find quick answers to common queries regarding delivery, sizing, returns, and ordering.
        </p>

        {/* Search */}
        <div className="relative mt-5 sm:mt-6 max-w-lg mx-auto">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#8a807a]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search keywords (e.g. returns, delivery, size, COD)..."
            className="w-full rounded-full border border-[#d9cdc4] bg-white py-2.5 sm:py-3 pl-11 pr-4 text-xs font-semibold text-[#1c1713] outline-none placeholder:text-[#8a807a] placeholder:font-normal focus:border-[#b0875a] shadow-xs"
          />
        </div>
      </div>

      <FAQCategoryFilter
        categories={CATEGORIES}
        selectedCategory={selectedCat}
        onSelectCategory={setSelectedCat}
      />

      {/* Accordion List */}
      <div className="max-w-3xl mx-auto space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-[20px] sm:rounded-[24px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 sm:p-12 text-center">
            <p className="text-sm font-semibold text-[#1c1713]">No matching questions found</p>
            <p className="mt-1 text-xs text-[#8a807a]">Try adjusting your search terms or contact our support team.</p>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => (
            <FAQAccordionItem
              key={idx}
              faq={faq}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))
        )}
      </div>

      {/* Help Banner */}
      <div className="mt-12 sm:mt-16 max-w-3xl mx-auto rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6 sm:p-8 text-center space-y-3">
        <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">Still have questions?</h3>
        <p className="text-xs text-[#5d534f]">Our customer support team is available 7 days a week to help with your orders.</p>
        <Link
          to="/contact"
          className="inline-block rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition shadow-xs"
        >
          Contact Customer Care
        </Link>
      </div>
    </PageShell>
  )
}
