import { auth } from '../lib/auth'
import { redirect } from 'next/navigation'
import OrderCount from '@/app/components/OrderCount'
export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user) redirect('/login')

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold text-[#2a2520] mb-6">My Profile</h1>

        <div className="bg-white border border-[#e8e3dc] rounded-2xl p-6 mb-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-[#f0ece5] flex items-center justify-center text-xl font-semibold text-[#2a2520]">
              {session.user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-[15px] font-medium text-[#2a2520]">{session.user.name}</p>
              <p className="text-[12px] text-[#b0a89e]">{session.user.email}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center py-3 border-b border-[#e8e3dc]">
              <p className="text-[13px] text-[#9a9590]">Name</p>
              <p className="text-[13px] font-medium text-[#2a2520]">{session.user.name}</p>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#e8e3dc]">
              <p className="text-[13px] text-[#9a9590]">Email</p>
              <p className="text-[13px] font-medium text-[#2a2520]">{session.user.email}</p>
            </div>
          </div>
        </div>

        {/* Order Count - Client Component */}
        <OrderCount email={session.user.email!} />
      </div>
    </main>
  )
}