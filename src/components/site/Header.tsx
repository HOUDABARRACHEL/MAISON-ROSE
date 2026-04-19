import { Link, NavLink } from "react-router-dom";
import { LogOut, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?category=apparel", label: "Apparel" },
  { to: "/shop?category=accessories", label: "Accessories" },
  { to: "/shop?category=home", label: "Home" },
  { to: "/shop?category=beauty", label: "Beauty" },
];

export const Header = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const accountHref = !user ? "/login" : user.role === "admin" ? "/admin/dashboard" : "/client/home";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="font-display text-xl tracking-tight">
          Maison<span className="text-accent-foreground/70"> Rosé</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.18em] transition-colors hover:text-foreground ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search" asChild>
            <Link to="/shop"><Search /></Link>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Account" asChild>
            <Link to={accountHref}><User /></Link>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Cart" className="relative">
            <ShoppingBag />
            {count > 0 && (
              <Badge
                variant="default"
                className="absolute -right-1 -top-1 h-5 min-w-5 justify-center rounded-full px-1 text-[10px]"
              >
                {count}
              </Badge>
            )}
          </Button>
          {user && (
            <Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => logout()}>
              <LogOut />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
