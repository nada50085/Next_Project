'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavigationItem {
  href: string
  title: string
}

export default function ActiveLink({ href, title }: NavigationItem) {
  const pathname = usePathname()
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))

  return (
    <Link
      href={href}
      style={{
  fontSize: '14px',
  fontWeight: isActive ? '600' : '500',
  color: isActive ? '#2a2520' : '#9a9590',
  padding: '7px 14px',
  borderRadius: '8px',
  backgroundColor: isActive ? '#f0ece6' : 'transparent',
  textDecoration: 'none',
  transition: 'all 0.2s',
}}
    >
      {title}
    </Link>
  )
}