import Banner from "@/components/layout/app/Banner"
import Navbar from "@/components/layout/app/Navbar"
import { Suspense } from "react"
import { Outlet } from "react-router-dom"

function AppLayout() {
  return (
    <Suspense>
      <Banner /> 
      <Navbar />
      <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Outlet />
      </main>
      {/* footer */}
      {/* Cart Sidebar */}
    </Suspense>
  )
}

export default AppLayout