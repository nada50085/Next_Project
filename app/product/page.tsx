import { Suspense } from 'react'
import ProductList from '../components/ProductList'
import Spinner from '../components/Spinner'

type Props = {
  searchParams: Promise<{ category?: string; q?: string }>
}

export const metadata = { title: 'Products | E-Commerce' }

export default async function ProductsPage({ searchParams }: Props) {
  const { category, q } = await searchParams
  const query = q ?? ''

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen text-center">
      <h1 className="text-2xl font-semibold text-[#2a2520] mb-4">All Products</h1>

      {/* Search */}
      <form action="/product" method="GET" className="mb-4">
        {category && <input type="hidden" name="category" value={category} />}
        <input
          name="q"
          defaultValue={query}
          placeholder="Search products..."
          className="border border-[#e8e3dc] rounded-xl px-4 py-2 text-sm w-full max-w-sm bg-white text-[#2a2520] outline-none focus:border-[#c8c2ba]"
        />
      </form>

      {/* Filter buttons */}
     <div className="flex gap-2 mb-6 flex-wrap justify-center">
        {['all', 'smartphones', 'laptops', 'fragrances'].map((cat) => (
          <a key={cat}
            href={cat === 'all' ? '/product' : `/product?category=${cat}`}
            className={`text-[12px] px-4 py-1.5 rounded-full border transition-colors capitalize
              ${(!category && cat === 'all') || category === cat
                ? 'bg-[#2a2520] text-white border-[#2a2520]'
                : 'bg-white text-[#9a9590] border-[#e8e3dc] hover:border-[#c8c2ba]'
              }`}>
            {cat}
          </a>
        ))}
      </div>

      <Suspense fallback={<Spinner />}>
  <ProductList category={category} query={query} />
</Suspense>
    </main>
  )
}