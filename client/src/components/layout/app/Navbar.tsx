import { assets } from "@/constants/content";
import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "@/types/pages/homePage.type";
import NavLink from "@/components/helper/NavLink";
import SearchBar from "./SearchBar";
import NavUserActions from "./NavUserActions";

function Navbar() {
  const user: User = {
    name: "Aayush Vyas",
    email: "user@example.com",
    isAdmin: true,
  };

  const { cartCount, setIsCartCount } = {
    cartCount: 5,
    setIsCartCount: (_data: any) => {},
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSubmitSearch = (e: SubmitEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      {
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        setSearchQuery("")
      }
    }
  };

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-app-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">
        <Link to="/" className="inline-flex shrink-0 items-center p-2">
          <img
            src={assets.logo_two}
            alt="Grocify"
            className="h-auto w-24 object-contain sm:w-28 md:w-30 lg:w-32"
          />
        </Link>
        <div className="w-full flex items-center justify-end gap-4 lg:gap-10">
          <NavLink />
          <SearchBar
            search={searchQuery}
            handleUserSearch={(e) => setSearchQuery(e.target.value)}
            handleSubmit={handleSubmitSearch}
          />
          <NavUserActions
            cartCount={cartCount}
            handleCartDisplay={() => setIsCartOpen(true)}
            user={user}
            userMenuOpen={userMenuOpen}
            handleUserMenu={setUserMenuOpen}
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
