import type { NavUserActionsProps } from "@/types/pages/homePage.type";
import {
  ChevronDown,
  MenuIcon,
  ShoppingCartIcon,
  UserIcon,
  XIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import UserMenuDropdown from "../../helper/UserMenuDropdown";

function NavUserActions({
  cartCount,
  handleCartDisplay,
  user,
  userMenuOpen,
  handleUserMenu,
}: NavUserActionsProps) {
  const navigate = useNavigate();

  const handleUserLogout = () => {
    handleUserMenu(false);
    navigate(`/`);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Cart */}
      <button
        className="relative hover:scale-75 hover:bg-orange-400/20 p-2 transition ease-in-out duration-250 rounded-full cursor-pointer"
        onClick={handleCartDisplay}
      >
        <ShoppingCartIcon className="size-5 text-orange-600 fill-orange-500/40" />
        {cartCount && (
          <span className="absolute -top-1 -right-0 size-4 bg-app-orange text-white text-[10px] rounded-full flex-center">
            {cartCount}{" "}
          </span>
        )}
      </button>
      {/* User */}
      <div className="relative">
        {user ? (
          <button
            className="flex items-center gap-1 p-2"
            onClick={() => handleUserMenu(true)}
          >
            <div className="size-7 rounded-full bg-green-950 text-white flex-center">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <ChevronDown className="size-4 text-zinc-500" />
          </button>
        ) : (
          <div className="flex-center gap-2">
            <Link
              to={"/auth?state=login"}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white bg-green-950 hover:bg-app-green-light "
            >
              <UserIcon size={16} /> Sign-In
            </Link>
            {userMenuOpen ? (
              <XIcon
                className="md:hidden"
                onClick={() => handleUserMenu(!userMenuOpen)}
              />
            ) : (
              <MenuIcon
                className="md:hidden"
                onClick={() => handleUserMenu(!userMenuOpen)}
              />
            )}
          </div>
        )}
        {userMenuOpen && (
          <UserMenuDropdown
            user={user}
            handleCloseMenu={() => handleUserMenu(false)}
            handleLogout={handleUserLogout}
          />
        )}
      </div>
    </div>
  );
}

export default NavUserActions;
