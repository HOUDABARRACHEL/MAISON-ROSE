import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const ClientHome = () => {
  const { user, logout } = useAuth();
  return (
    <main className="min-h-screen bg-background">
      <div className="container-page py-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">My account</p>
            <h1 className="mt-1 font-display text-3xl">Welcome, {user?.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <div className="flex gap-2">
            <Button asChild>
              <Link to="/shop">Continue shopping</Link>
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              Sign out
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Orders</p>
            <p className="mt-2 font-display text-2xl">No orders yet</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Wishlist</p>
            <p className="mt-2 font-display text-2xl">Empty</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ClientHome;
