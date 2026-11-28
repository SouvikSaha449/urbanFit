import { Suspense } from 'react'
import ProductDetailPage from '@/views/ProductDetailPage'
import RouteLoader from '@/components/ui/RouteLoader'
import { products } from '@/data/products'

export function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = products.find((p) => String(p.id) === String(id))

  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'The requested product could not be found on UrbanFit.',
    }
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: `${product.title} | UrbanFit`,
      description: product.description,
      images: product.image ? [{ url: product.image, alt: product.title }] : [],
    },
  }
}

export default async function Page({ params }) {
  const { id } = await params
  const product = products.find((p) => String(p.id) === String(id)) ?? null
  const relatedProducts = product
    ? products.filter((p) => String(p.id) !== String(id) && p.group === product.group).slice(0, 4)
    : []

  return (
    <Suspense fallback={<RouteLoader />}>
      <ProductDetailPage
        productId={id}
        initialProduct={product}
        initialRelated={relatedProducts}
      />
    </Suspense>
  )
}
