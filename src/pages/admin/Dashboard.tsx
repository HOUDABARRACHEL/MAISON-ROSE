import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  return (
    <main className="min-h-screen bg-background">
      <div className="container-page py-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Admin</p>
            <h1 className="mt-1 font-display text-3xl">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Signed in as {user?.email}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link to="/">View store</Link>
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              Sign out
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Products", "Categories", "Orders"].map((label) => (
            <div key={label} className="rounded-xl border border-border/60 bg-card p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
              <p className="mt-2 font-display text-2xl">Coming soon</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;
