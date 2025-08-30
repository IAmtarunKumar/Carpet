import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const categories = [
  { label: "COTTON YOGA MATS", path: "/cotton-yoga-mats" },
  { label: "BEDSIDE RUNNERS",  path: "/bedside-runners" },
  { label: "MATS COLLECTION",  path: "/mats-collection" },
  { label: "BATH MATS",        path: "/bath-mats" },
  { label: "AREA RUGS",        path: "/area-rugs" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white">
      {/* 1) Sale bar */}
      <div className="w-full bg-rose-100 text-rose-900 text-center text-[11px] sm:text-xs py-1.5 sm:py-2 px-2">
        August Super Sale! - 50% Off • ⏱️ 00H:38M:59S
      </div>

      {/* 2) Main bar */}
      <div className="w-full border-b bg-white">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between py-3 sm:py-5 px-3 sm:px-6">
          
          {/* left: hamburger (mobile only) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-black"
          >
            {/* 3 lines icon */}
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

          {/* center logo */}
          <Link to="/" className="flex-1 flex justify-center md:justify-start">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-7 sm:h-8 md:h-10 object-contain"
              onError={(e)=>{e.currentTarget.outerHTML='<div class="font-extrabold">Logo</div>';}}
            />
          </Link>

          {/* right icons */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button onClick={() => navigate("/account")} aria-label="Account" className="hover:text-black">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 20a8 8 0 1 1 16 0v1H4v-1z"/>
              </svg>
            </button>
            <button onClick={() => navigate("/cart")} aria-label="Cart" className="hover:text-black">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h15l-1.5 9H7.5L6 6zM6 6 5 3H3M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 3) Categories bar (desktop) */}
      <div className="hidden md:block w-full border-b bg-white">
        <nav className="max-w-[1200px] mx-auto">
          <ul className="flex justify-between text-sm font-semibold text-gray-700 px-6">
            {categories.map(({ label, path }) => (
              <li key={path} className="relative py-4">
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `block ${isActive ? "text-black" : "text-gray-700 hover:text-black"}`
                  }
                >
                  {label}
                  <span className={`absolute left-0 right-0 -bottom-[1px] h-0.5 ${pathname === path ? "bg-black" : "bg-transparent"}`} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* 4) Mobile slide menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b shadow-md">
          <ul className="flex flex-col px-4 py-3 space-y-2 text-sm font-semibold text-gray-700">
            {categories.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 ${isActive ? "text-black" : "text-gray-700 hover:text-black"}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
