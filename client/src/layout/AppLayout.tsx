import { Suspense } from "react"
import { Outlet } from "react-router-dom"

function AppLayout() {
  return (
    <Suspense>
      {/* Banner */} 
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