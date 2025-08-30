import { useEffect, useState } from "react";
import { listProducts } from "../../products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage({ title, slug }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    listProducts(slug).then((data) => {
      if (alive) {
        setItems(data);
        setLoading(false);
      }
    });
    return () => { alive = false; };
  }, [slug]);

  return (
    <main className="max-w-[1150px] mx-auto px-3 sm:px-4 md:px-6 pb-10">
      <h1 className="text-center font-extrabold tracking-[.08em] mt-4 mb-3 text-2xl sm:text-3xl">
        {title}
      </h1>

      {loading ? (
        <div className="py-10 text-center text-gray-500">Loading…</div>
      ) : (
        <section className="grid gap-4 sm:gap-6 mt-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      )}
    </main>
  );
}
