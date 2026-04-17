import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { Input } from "@/components/ui/input";
import { useCategories, useProducts } from "@/hooks/useProducts";
import { cn } from "@/lib/utils";

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const categorySlug = params.get("category") ?? undefined;

  const { data: categories = [] } = useCategories();
  const { data: products = [], isLoading } = useProducts({ search, categorySlug });

  const setParam = (key: string, value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const heading = useMemo(() => {
    if (categorySlug) return categories.find((c) => c.slug === categorySlug)?.name ?? "Shop";
    return "All products";
  }, [categorySlug, categories]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="container-page pt-12">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Shop</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">{heading}</h1>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterChip active={!categorySlug} onClick={() => setParam("category", undefined)}>
              All
            </FilterChip>
            {categories.map((c) => (
              <FilterChip
                key={c.id}
                active={categorySlug === c.slug}
                onClick={() => setParam("category", c.slug)}
              >
                {c.name}
              </FilterChip>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setParam("q", e.target.value || undefined)}
              placeholder="Search the shop"
              className="pl-9"
            />
          </div>
        </div>
      </section>

      <section className="container-page mt-12">
        {isLoading ? (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-muted rounded-sm" />
                <div className="mt-4 h-4 w-2/3 bg-muted rounded" />
                <div className="mt-2 h-3 w-1/3 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl">Nothing matches.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear your filters.</p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

const FilterChip = ({
  active, onClick, children,
}: { active?: boolean; onClick?: () => void; children: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={cn(
      "rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors",
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "border-border bg-transparent text-muted-foreground hover:border-foreground hover:text-foreground"
    )}
  >
    {children}
  </button>
);

export default Shop;
