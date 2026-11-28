'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useParams, useSearchParams } from 'next/navigation'
import { products as allProducts } from '@/data/products'
import PageShell from '@/components/ui/PageShell'
import PageHeaderNav from '@/components/ui/PageHeaderNav'
import ProductImageGallery from '@/components/product/ProductImageGallery'
import ProductInfo from '@/components/product/ProductInfo'
import CompleteTheLook from '@/components/product/CompleteTheLook'
import RelatedProducts from '@/components/product/RelatedProducts'
import RecentlyViewed, { recordRecentlyViewed } from '@/components/product/RecentlyViewed'
import ReviewsSection from '@/components/reviews/ReviewsSection'

export default function ProductDetailPage({ productId, initialProduct, initialRelated }) {
  const params = useParams()
  const id = productId ?? params?.id
  const searchParams = useSearchParams()
  const initialColorParam = searchParams.get('color')

  const product = useMemo(
    () => initialProduct ?? allProducts.find((p) => String(p.id) === String(id)) ?? null,
    [id, initialProduct]
  )

  const relatedProducts = useMemo(
    () =>
      initialRelated ??
      (product
        ? allProducts.filter((p) => String(p.id) !== String(id) && p.group === product.group).slice(0, 4)
        : []),
    [id, product, initialRelated]
  )

  const initialColorIdx =
    product?.colors && initialColorParam
      ? product.colors.findIndex((c) => c.toLowerCase() === initialColorParam.toLowerCase())
      : -1

  const [selectedImage, setSelectedImage] = useState(initialColorIdx >= 0 ? initialColorIdx : 0)
  const [selectedColor, setSelectedColor] = useState(
    initialColorIdx >= 0 ? product.colors[initialColorIdx] : (product?.colors?.[0] ?? 'Default')
  )
  const [prevSyncKey, setPrevSyncKey] = useState(`${id}-${initialColorParam ?? ''}`)

  const syncKey = `${id}-${initialColorParam ?? ''}`
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey)
    setSelectedImage(initialColorIdx >= 0 ? initialColorIdx : 0)
    setSelectedColor(
      initialColorIdx >= 0 ? product.colors[initialColorIdx] : (product?.colors?.[0] ?? 'Default')
    )
  }

  useEffect(() => {
    if (product) {
      recordRecentlyViewed(product.id)
    }
  }, [product])

  if (!product) {
    return (
      <PageShell maxWidth="max-w-4xl" py="py-20">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8a807a]">UrbanFit</p>
          <h1 className="mt-4 text-3xl font-bold uppercase tracking-[0.12em] text-[#1c1713]">Product not found</h1>
          <Link
            href="/products"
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
