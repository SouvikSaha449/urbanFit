import { useCart } from '../contexts/CartContext'
import { useToast } from '../contexts/ToastContext'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import CartItemCard from '../components/cart/CartItemCard'
import CartSummarySidebar from '../components/cart/CartSummarySidebar'
import CartEmptyState from '../components/cart/CartEmptyState'

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems, clearCart, addToCart } = useCart()
  const { addToast } = useToast()

  function handleClearBag() {
    const snapshot = [...items]
    clearCart()
    addToast({
      message: `${snapshot.length} item${snapshot.length > 1 ? 's' : ''} removed from bag`,
      type: 'info',
      duration: 6000,
      action: {
        label: 'Undo',
        onClick: () => snapshot.forEach((item) => addToCart(item)),
      },
    })
  }

  if (items.length === 0) {
    return <CartEmptyState />
  }

  return (
    <PageShell py="py-6 sm:py-8 md:py-14">
      {/* Back to Catalog Nav */}
      <PageHeaderNav
        backTo="/products"
        backLabel="Back to Shop"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shopping Bag' }
        ]}
      />

      <div className="mb-6 sm:mb-8 flex flex-col gap-3 border-b border-[#efe4dc] pb-5 sm:pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Your selection</p>
          <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#1c1713]">Shopping bag</h1>
          <p className="mt-1 text-xs sm:text-sm text-[#5d534f]">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClearBag}
          className="w-fit text-xs font-semibold uppercase tracking-[0.12em] text-[#8a807a] hover:text-[#c0392b] transition"
        >
          Clear bag
        </button>
      </div>

      <div className="grid gap-6 md:gap-6 md:grid-cols-[1.5fr_0.7fr] lg:gap-8 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <CartItemCard
              key={item.cartKey ?? item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <CartSummarySidebar totalItems={totalItems} subtotal={subtotal} />
      </div>
    </PageShell>
  )
}
