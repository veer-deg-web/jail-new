import Naavbar from '@/components/Naavbar'
import ProductListingPage from '@/components/product/productview'
import Breadcrumbs from '@/components/Breadcrumbs'
import { getCategoryBySlug, getProductsByCategory } from '@/lib/data'
import { notFound } from 'next/navigation'
import React from 'react'

interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug)
  
  if (!category) {
    notFound()
  }

  const products = getProductsByCategory(categorySlug)
  const breadcrumbItems = [
    { name: category.name, href: `/${category.slug}`, current: true }
  ]

  return (
    <div className="bg-white dark:bg-black min-h-screen transition-colors duration-300">
      <Naavbar/>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Fixed Header */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Breadcrumbs items={breadcrumbItems} />
            <h1 className="text-4xl font-bold text-center text-black dark:text-white mt-4">{category.name}</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProductListingPage 
            categoryName={category.name}
            products={products}
          />
        </div>
      </div>
    </div>
  )
}

export default CategoryPage;