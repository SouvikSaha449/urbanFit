import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import ContactForm from '../components/contact/ContactForm'
import ContactInfoCards from '../components/contact/ContactInfoCards'

export default function ContactPage() {
  return (
    <PageShell py="py-6 sm:py-8 md:py-16">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/profile"
        backLabel="Back to Account"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us' }
        ]}
      />

      {/* Header */}
      <div className="mb-8 sm:mb-12 text-center max-w-2xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">We are here to help</p>
        <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
          Get in Touch
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#5d534f]">
          Have a question about your order, sizing, or styling advice? Reach out to our customer care team.
        </p>
      </div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] max-w-5xl mx-auto">
        <ContactForm />
        <ContactInfoCards />
      </div>
    </PageShell>
  )
}
