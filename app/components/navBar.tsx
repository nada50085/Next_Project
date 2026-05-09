'use client'

import { useSession, signOut } from 'next-auth/react'
import ActiveLink from './navigation'
import Link from 'next/link'

const links = [
  { href: '/', title: 'Home' },
  { href: '/product', title: 'Products' },
  { href: '/categories', title: 'Categories' },
  { href: '/cart', title: 'Cart' },
]

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-white border-b border-[#e8e3dc] px-7 py-4 flex gap-2 items-center">
      {links.map((link) => (
        <ActiveLink key={link.href} href={link.href} title={link.title} />
      ))}

      <div className="ml-auto flex items-center gap-2">
        {session?.user ? (
          <>
            <span className="text-[12px] text-[#9a9590]">{session.user.name}</span>
            <ActiveLink href="/profile" title="Profile" />
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="text-[12px] px-4 py-1.5 rounded-full border border-[#e8e3dc] text-[#9a9590] hover:border-[#c8c2ba] transition-colors">
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="text-[12px] px-4 py-1.5 rounded-full border border-[#e8e3dc] text-[#9a9590] hover:border-[#c8c2ba] transition-colors">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}