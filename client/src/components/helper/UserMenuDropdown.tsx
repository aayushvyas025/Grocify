import type { UserMenuDropdownProps } from "@/types/pages/homePage.type";
import { UserIcon } from "lucide-react";
import { Link } from "react-router-dom";


function UserMenuDropdown({ user, handleCloseMenu }: UserMenuDropdownProps) {
  return (
    <div className="fixed inset-0 z-40" onClick={handleCloseMenu}>
      <div className="absolute top-10 right-0 mt-2.5 w-56 bg-white rounded-xl shadow-lg border border-app-border py-2 z-50 animate-fade-in">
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
        </div>
      </div>
    </div>
  );
}

export default UserMenuDropdown;
