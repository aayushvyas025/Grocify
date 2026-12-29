import { navLinks } from "@/constants/content";
import { Link } from "react-router-dom";

function NavLink() {
  return (
    <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
      {navLinks.map((link) => (
        <Link key={link.id} to={link.route} className={link.style}>
          {link.title}
        </Link>
      ))}
    </div>
  );
}

export default NavLink;
