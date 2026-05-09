import Link from 'next/link'
import AddToCartButton from './AddToCartButton'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}

type Props = { category?: string; query?: string }

async function getProducts(category?: string, query?: string): Promise<Product[]> {
  let url = 'https://dummyjson.com/products'
  if (query) {
    url = `https://dummyjson.com/products/search?q=${query}`
  } else if (category) {
    url = `https://dummyjson.com/products/category/${category}`
  }
  const res = await fetch(url, { cache: 'no-store' })
  const data = await res.json()
  return data.products ?? []
}

export default async function ProductList({ category, query }: Props) {
  const products = await getProducts(category, query)

  if (products.length === 0) {
    return <p className="text-[#b0a89e] text-sm">No products found.</p>
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product: Product) => (
          <div key={product.id}
            className="bg-white border border-[#e8e3dc] rounded-xl overflow-hidden hover:border-[#c8c2ba] transition-colors flex flex-col">
            <Link href={`/product/${product.id}`}>
              <img src={product.thumbnail} alt={product.title}
                className="w-full aspect-square object-cover bg-[#f0ece5]" />
              <div className="p-3">
                <p className="text-[13px] font-medium text-[#2a2520] truncate">{product.title}</p>
                <p className="text-[11px] text-[#b0a89e] mt-1 mb-2">{product.category}</p>
                <p className="text-[13px] font-semibold text-[#3a8c5c]">${product.price}</p>
              </div>
            </Link>
            <div className="px-3 pb-3 mt-auto">
              <AddToCartButton product={{
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}