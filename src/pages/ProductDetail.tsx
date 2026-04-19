import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { useProduct } from "@/hooks/useProducts";
import { formatPrice } from "@/lib/types";
import { useCart } from "@/context/CartContext";

const ProductDetail = () => {
  const { slug = "" } = useParams();
  const { data: product, isLoading } = useProduct(slug);
  const { addItem } = useCart();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <div className="container-page pt-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to shop
        </Link>
      </div>

      {isLoading ? (
        <div className="container-page mt-8 grid animate-pulse gap-12 md:grid-cols-2">
          <div className="aspect-[4/5] rounded-sm bg-muted" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-muted rounded" />
            <div className="h-4 w-1/3 bg-muted rounded" />
            <div className="h-24 bg-muted rounded" />
          </div>
        </div>
      ) : !product ? (
        <div className="container-page py-32 text-center">
          <p className="font-display text-3xl">Not found.</p>
          <Button variant="link" asChild className="mt-4"><Link to="/shop">Back to shop</Link></Button>
        </div>
      ) : (
        <article className="container-page mt-8 grid gap-12 md:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
            {product.image_url && (
              <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
            )}
          </div>

          <div className="md:pt-8">
            {product.category?.name && (
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{product.category.name}</p>
            )}
            <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
            <div className="mt-4 text-xl tabular-nums">{formatPrice(Number(product.price))}</div>

            <p className="mt-8 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-10 flex items-center gap-3">
              <Button
                variant="hero"
                size="xl"
                disabled={product.stock <= 0}
                onClick={() =>
                  addItem({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    imageUrl: product.image_url,
                  })
                }
              >
                <ShoppingBag /> {product.stock > 0 ? "Add to bag" : "Sold out"}
              </Button>
            </div>

            <dl className="mt-12 space-y-3 border-t border-border/60 pt-8 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">In stock</dt><dd>{product.stock}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>Carbon-neutral, 2–4 days</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Returns</dt><dd>Free within 30 days</dd></div>
            </dl>
          </div>
        </article>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
