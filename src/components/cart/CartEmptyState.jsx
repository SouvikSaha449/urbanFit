import PageShell from '@/components/ui/PageShell'
import EmptyState from '@/components/ui/EmptyState'

export default function CartEmptyState() {
  return (
    <PageShell maxWidth="max-w-4xl" py="py-16">
      <EmptyState
        icon="fa-bag-shopping"
        title="Your bag is empty"
        description="Add a few curated essentials to your wardrobe and come back here."
        action={{ label: 'Explore Collection', href: '/products' }}
        size="lg"
      />
    </PageShell>
  )
}
