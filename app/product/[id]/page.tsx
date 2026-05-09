import AddToCartButton from '../../components/AddToCartButton'

type Props = { params: Promise<{ id: string }> }

export const revalidate = 60 

async function getProduct(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`)
  return res.json()
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)
  return { title: `${product.title} | E-Commerce` }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-xl mx-auto bg-white border border-[#e8e3dc] rounded-2xl overflow-hidden">
        <img src={product.thumbnail} alt={product.name}
          className="w-full aspect-square object-cover bg-[#f0ece5]" />
        <div className="p-5">
          <p className="text-[11px] text-[#b0a89e] uppercase mb-1">{product.category}</p>
          <h1 className="text-lg font-semibold text-[#2a2520] mb-2">{product.title}</h1>
          <p className="text-[13px] text-[#9a9590] mb-4">{product.description}</p>
          <p className="text-xl font-bold text-[#3a8c5c]">${product.price}</p>
        </div>
        <div className="p-5">
  <p className="text-[11px] text-[#b0a89e] uppercase mb-1">{product.category}</p>
  <h1 className="text-lg font-semibold text-[#2a2520] mb-2">{product.title}</h1>
  <p className="text-[13px] text-[#9a9590] mb-4">{product.description}</p>
  <p className="text-xl font-bold text-[#3a8c5c]">${product.price}</p>
  <AddToCartButton product={{
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
  }} />
</div>
      </div>
    </main>
  )
}