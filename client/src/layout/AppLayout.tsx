import Banner from "@/components/home/Banner"
import { Suspense } from "react"
import { Outlet } from "react-router-dom"

function AppLayout() {
  return (
    <Suspense>
      {/* Banner */} 
      <Banner />
      {/* Navbar */}
      <main className="min-h-screen">
        <Outlet />
      </main>
      {/* footer */}
      {/* Cart Sidebar */}
    </Suspense>
  )
}

export default AppLayout