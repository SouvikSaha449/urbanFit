import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProducts } from '../data/products'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import ProductImageGallery from '../components/product/ProductImageGallery'
import ProductInfo from '../components/product/ProductInfo'
import CompleteTheLook from '../components/product/CompleteTheLook'
import RelatedProducts from '../components/product/RelatedProducts'
import RecentlyViewed, { recordRecentlyViewed } from '../components/product/RecentlyViewed'
import ReviewsSection from '../components/reviews/ReviewsSection'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [allProducts, setAllProducts] = useState([])
  const [relatedProducts, setRelatedProducts] = useState([])
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const products = await fetchProducts()
      if (!active) return
      setAllProducts(products)
      const found = products.find((p) => String(p.id) === String(id)) ?? null
      setProduct(found)
      setSelectedImage(0)
      setSelectedColor(found?.colors?.[0] ?? 'Default')
      if (found) {
        recordRecentlyViewed(found.id)
      }
      setRelatedProducts(
        products.filter((p) => String(p.id) !== String(id) && p.group === found?.group).slice(0, 4)
      )
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <PageShell>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="h-[520px] animate-pulse rounded-[30px] bg-[#f3ede8]" />
            <div className="grid grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-28 animate-pulse rounded-[20px] bg-[#f3ede8]" />
              ))}
            </div>
          </div>
          <div className="h-[520px] animate-pulse rounded-[30px] bg-[#f3ede8]" />
        </div>
      </PageShell>
    )
  }

  if (!product) {
    return (
      <PageShell maxWidth="max-w-4xl" py="py-20">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8a807a]">UrbanFit</p>
          <h1 className="mt-4 text-3xl font-bold uppercase tracking-[0.12em] text-[#1c1713]">Product not found</h1>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-full bg-[#1c1713] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white"
          >
            Back to catalog
          </Link>
        </div>
      </PageShell>
    )
  }

  const imageList = product.images?.length > 0 ? product.images : [product.image]

  return (
    <PageShell>
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/products"
        backLabel="Back to Catalog"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Catalog', href: '/products' },
          { label: product.category.replaceAll('-', ' '), href: `/products?category=${product.category}` },
          { label: product.title }
        ]}
      />

      {/* Main: gallery + info */}
      <div className="grid gap-6 md:gap-8 lg:gap-10 xl:gap-14 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_0.9fr] items-start max-w-6xl mx-auto">
        <ProductImageGallery
          images={imageList}
          selectedIndex={selectedImage}
          onSelect={(idx) => {
            setSelectedImage(idx)
            if (product.colors?.[idx]) {
              setSelectedColor(product.colors[idx])
            }
          }}
          stock={product.stock}
          title={product.title}
        />
        <ProductInfo
          product={product}
          selectedColor={selectedColor}
          onColorChange={(color, idx) => {
            setSelectedColor(color)
            if (idx < imageList.length) {
              setSelectedImage(idx)
            }
          }}
        />
      </div>

      <CompleteTheLook currentProduct={product} allProducts={allProducts} />
      <ReviewsSection product={product} />
      <RelatedProducts products={relatedProducts} group={product.group} />
      <RecentlyViewed currentProductId={product.id} />
    </PageShell>
  )
}
