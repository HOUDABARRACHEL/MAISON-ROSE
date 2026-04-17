import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="font-display text-xl">Maison Rosé</div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Considered essentials in beige, black and blush. Made slowly, sent with care.
          </p>
        </div>
        {[
          { title: "Shop", links: [["All", "/shop"], ["Apparel", "/shop?category=apparel"], ["Home", "/shop?category=home"]] },
          { title: "Studio", links: [["About", "/"], ["Journal", "/"], ["Contact", "/"]] },
          { title: "Care", links: [["Shipping", "/"], ["Returns", "/"], ["Terms", "/"]] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{col.title}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="hover:underline underline-offset-4">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-page border-t border-border/60 py-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Maison Rosé. All rights reserved.
      </div>
    </footer>
  );
};
