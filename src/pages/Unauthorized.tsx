import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Unauthorized = () => {
  const { user, logout } = useAuth();
  const home = user?.role === "admin" ? "/admin/dashboard" : "/client/home";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="container-page max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">403</p>
        <h1 className="mt-3 font-display text-3xl">Unauthorized</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You don't have permission to view this page.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild>
            <Link to={home}>Go home</Link>
          </Button>
          <Button variant="outline" onClick={() => logout()}>
            Sign out
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Unauthorized;
