import type React from "react"
import { Inter } from "next/font/google"
import "../globals.css"
import { AdminNav } from "./nav"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Yenko Admin Dashboard",
  description: "Admin dashboard for Yenko assessment responses",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-100">
          <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
              <h1 className="text-xl font-bold text-dark-turquoise">Yenko Admin Dashboard</h1>
            </div>
          </header>
          <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <AdminNav />
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
