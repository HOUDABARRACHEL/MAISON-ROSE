import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { useCategories, useProducts } from "@/hooks/useProducts";
import hero from "@/assets/hero.jpg";

const Index = () => {
  const { data: featured = [] } = useProducts({ featured: true });
  const { data: categories = [] } = useCategories();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="container-page grid gap-10 pt-10 md:grid-cols-12 md:gap-12 md:pt-16">
        <div className="md:col-span-5 md:pt-12 lg:pt-20">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground animate-fade-in">
            Spring · MMXXVI
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance md:text-6xl lg:text-7xl animate-fade-in-up">
            Quiet pieces, <em className="text-accent-foreground/80">slowly</em> made.
          </h1>
          <p className="mt-6 max-w-md text-base text-muted-foreground animate-fade-in-up [animation-delay:120ms]">
            A small boutique of apparel, accessories and home objects in a palette of beige, black and blush — designed to last beyond the season.
          </p>
          <div className="mt-8 flex items-center gap-3 animate-fade-in-up [animation-delay:240ms]">
            <Button variant="hero" size="lg" asChild>
              <Link to="/shop">Shop the edit <ArrowRight /></Link>
            </Button>
            <Button variant="link" asChild>
              <Link to="/shop?category=home">Explore home</Link>
            </Button>
          </div>
        </div>
        <div className="md:col-span-7 animate-fade-in [animation-delay:120ms]">
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-soft md:aspect-[5/6]">
            <img src={hero} alt="Maison Rosé spring collection still life" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page mt-24">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl md:text-4xl">By category</h2>
          <Link to="/shop" className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.slug}`}
              className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-sm bg-secondary p-6 hover-lift"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative">
                <div className="font-display text-2xl">{c.name}</div>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page mt-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">The edit</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Featured pieces</h2>
          </div>
          <Link to="/shop" className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
            Shop all
          </Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="container-page mt-32">
        <blockquote className="mx-auto max-w-3xl text-center font-display text-3xl leading-snug text-balance md:text-4xl">
          “Buy less, choose well, make it last.”
          <footer className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">— our north star</footer>
        </blockquote>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
