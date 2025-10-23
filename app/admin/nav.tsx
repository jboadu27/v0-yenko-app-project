"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, BarChart } from "lucide-react"

export function AdminNav() {
  const pathname = usePathname()

  const navItems = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: Home,
      exact: true,
    },
    {
      href: "/admin/search",
      label: "Search",
      icon: Search,
    },
    {
      href: "/admin/analytics",
      label: "Analytics",
      icon: BarChart,
    },
  ]

  return (
    <nav className="flex space-x-1 mb-6">
      {navItems.map((item) => {
        const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex items-center px-3 py-2 text-sm font-medium rounded-md
              ${isActive ? "bg-blue-yenko text-white" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}
            `}
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
