import { useMemo } from "react";

export default function FilterBar({ filters, setFilters, facetOptions, total }) {
  const priceOptions = [
    { label: "All", value: "ALL" },
    { label: "Under ₹3000", value: "U3000" },
    { label: "₹3000–₹5000", value: "3000-5000" },
    { label: "₹5000–₹8000", value: "5000-8000" },
    { label: "₹8000+", value: "8000P" },
  ];

  const sortOptions = [
    { label: "Popularity", value: "pop" },
    { label: "Price: Low to High", value: "plh" },
    { label: "Price: High to Low", value: "phl" },
    // { label: "Newest", value: "new" },
  ];

  const wrap = "px-3 py-2 text-sm font-semibold rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100";
  const select =
    "bg-transparent outline-none text-sm font-semibold pl-0 pr-6 appearance-none cursor-pointer";

  // helper
  const Opts = ({ list }) =>
    list.map((v) => (
      <option key={v} value={v}>
        {v}
      </option>
    ));

  const SortOpts = useMemo(
    () => sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>),
    []
  );

  return (
    <div className="mt-4 mb-2">
      <div className="bg-white border border-gray-200 rounded-md p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* Product Type */}
          <div className={wrap}>
            <label className="mr-2">Product Type</label>
            <select
              className={select}
              value={filters.type}
              onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
            >
              <option value="ALL">All</option>
              <Opts list={facetOptions.types} />
            </select>
            <span className="ml-1">▾</span>
          </div>

          {/* Size */}
          <div className={wrap}>
            <label className="mr-2">Size</label>
            <select
              className={select}
              value={filters.size}
              onChange={(e) => setFilters((f) => ({ ...f, size: e.target.value }))}
            >
              <option value="ALL">All</option>
              <Opts list={facetOptions.sizes} />
            </select>
            <span className="ml-1">▾</span>
          </div>

          {/* Colour/Variant */}
          <div className={wrap}>
            <label className="mr-2">Colour/Variant</label>
            <select
              className={select}
              value={filters.color}
              onChange={(e) => setFilters((f) => ({ ...f, color: e.target.value }))}
            >
              <option value="ALL">All</option>
              <Opts list={facetOptions.colors} />
            </select>
            <span className="ml-1">▾</span>
          </div>

          {/* Price Range */}
          <div className={wrap}>
            <label className="mr-2">Price Range</label>
            <select
              className={select}
              value={filters.price}
              onChange={(e) => setFilters((f) => ({ ...f, price: e.target.value }))}
            >
              {priceOptions.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            <span className="ml-1">▾</span>
          </div>

          {/* Sort (push to right) */}
          <div className="ml-auto flex items-center text-sm">
            <span className="mr-2">☰</span>
            <label className="font-bold mr-2">Sort:</label>
            <select
              className="outline-none text-sm font-semibold"
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
            >
              {SortOpts}
            </select>
          </div>

          {/* count */}
          <div className="text-xs text-gray-500 w-full sm:w-auto sm:ml-2">
            Showing <b>{total}</b> items
          </div>
        </div>
      </div>
    </div>
  );
}
