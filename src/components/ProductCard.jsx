export default function ProductCard({ product }) {
  return (
    <article className="relative">
      {product.badge && (
        <div className="absolute left-1 top-1 bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded">
          {product.badge}
        </div>
      )}

      <div className="aspect-[4/3] bg-gray-100 border border-gray-200 rounded-md overflow-hidden">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" loading="lazy" />
      </div>

      <h3 className="text-xs sm:text-sm font-bold mt-2 leading-snug line-clamp-2">
        {product.title}
      </h3>

      <div className="flex items-baseline gap-2 mt-1">
        <div className="font-black text-sm sm:text-base">₹{product.price}</div>
        {product.mrp && <div className="line-through text-gray-500 text-xs sm:text-sm">₹{product.mrp}</div>}
        {product.off && <div className="text-red-600 font-extrabold text-[11px]">{product.off} OFF</div>}
      </div>
    </article>
  );
}
