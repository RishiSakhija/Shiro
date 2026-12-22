import { notFound } from 'next/navigation'
import { getProductBySlug, getProductVariants, getStock, mockCategories } from '@/lib/mock-data'
import { ProductDetail } from '@/components/storefront/ProductDetail'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: `${product.name} - Shiro Toys`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images[0] || '/og-image.jpg',
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const variants = getProductVariants(product.id)
  const stock = getStock(product.id)
  const category = mockCategories.find(c => c.id === product.category_id)

  return (
    <ProductDetail
      product={product}
      variants={variants}
      stock={stock}
      category={category}
    />
  )
}