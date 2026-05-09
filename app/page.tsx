import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] gap-4 p-8 bg-[#faf9f7]">
  <h1 className="text-4xl font-semibold text-[#2a2520]">Welcome to our store</h1>
  <Link href="/product"
    className="mt-4 bg-[#2a2520] text-[#faf9f7] text-sm font-medium py-2.5 px-6 rounded-xl hover:bg-[#3a3530] transition-colors">
    Browse Products →
  </Link>
</main>
  )
}