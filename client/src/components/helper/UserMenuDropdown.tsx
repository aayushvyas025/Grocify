import type { UserMenuDropdownProps } from "@/types/pages/homePage.type";
import {
  ArrowUpRightIcon,
  LogOutIcon,
  MapPinHouse,
  Package,
  ShieldEllipsisIcon,
  UserIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

function UserMenuDropdown({ user, handleCloseMenu, handleLogout }: UserMenuDropdownProps) {
  return (
    <div className="fixed inset-0 z-40" onClick={handleCloseMenu}>
      <div className="absolute top-20 right-2 mt-2.5 w-56 bg-white rounded-xl shadow-lg border border-app-border py-2 z-50 animate-fade-in">
        {user && (
          <div className="px-4 py-2 border-b border-app-border">
            {[user.name, user.email].map((info, index) => (
              <p key={index} className="text-sm font-medium text-zinc-900">
                {info}
              </p>
            ))}
          </div>
        )}
        <div onClick={handleCloseMenu}>
          {!user && (
            <Link to={"/auth?state=login"} className="dropdown-link">
              <UserIcon size={16} /> Sign-In
            </Link>
          )}
          {user && (
            <Link to={"/user/orders"} className="dropdown-link">
              <Package size={16} /> My Orders
            </Link>
          )}
          {user && (
            <Link to={"/user/delivery-details"} className="dropdown-link">
              <MapPinHouse size={16} /> My Details
            </Link>
          )}
          <Link to={"/products"} className="dropdown-link md:!hidden">
            <ArrowUpRightIcon size={16} /> All Products
          </Link>
          <Link to={"/deals"} className="dropdown-link md:!hidden">
            <ArrowUpRightIcon size={16} /> Flash Deals
          </Link>
          {user?.isAdmin && (
            <Link to={"/admin/products"} className="dropdown-link">
              <ShieldEllipsisIcon
                size={16}
                className="fill-app-orange-dark/40 text-app-orange-dark"
              />{" "}
              <span className="text-app-orange-dark">Admin Panel</span>
            </Link>
          )}
          {user && (
            <div className="border-t border-app-border pt-1">
              <button className="flex items-center gap-3 px-4 py-2.5 text-sm text-app-error hover:bg-red-50 w-full transition-colors" onClick={handleLogout}>
                <LogOutIcon size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserMenuDropdown;
