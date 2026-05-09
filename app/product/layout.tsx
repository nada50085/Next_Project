export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <div className="bg-gray-100 p-4 border-b">
        <h2 className="text-xl font-bold text-slate-700"> Products Section</h2>
      </div>
      {children}
    </section>
  )
}