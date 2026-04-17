import { Link } from "react-router-dom";
import { Product, formatPrice } from "@/lib/types";

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block animate-fade-in-up"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-secondary" />
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base leading-tight">{product.name}</h3>
          {product.category?.name && (
            <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-muted-foreground">
              {product.category.name}
            </p>
          )}
        </div>
        <div className="text-sm tabular-nums">{formatPrice(Number(product.price))}</div>
      </div>
    </Link>
  );
};
