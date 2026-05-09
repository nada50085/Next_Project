const categories = [
  { slug: 'smartphones', label: '📱 Smartphones' },
  { slug: 'laptops', label: '💻 Laptops' },
  { slug: 'fragrances', label: '🌸 Fragrances' },
  { slug: 'groceries', label: '🛒 Groceries' },
]

export default function CategoriesPage() {
  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen ">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-[#2a2520] mb-6">Categories</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <a key={cat.slug} href={`/categories/${cat.slug}`}
              className="bg-white border border-[#e8e3dc] rounded-xl p-5 text-center hover:bg-[#f5f1eb] hover:border-[#c8c2ba] transition-all text-[13px] font-medium text-[#2a2520]">
              {cat.label}
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}