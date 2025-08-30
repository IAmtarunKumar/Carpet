import { Link } from "react-router-dom";

export default function CartPage() {
  return (
    <div className="min-h-[70vh]">
      <div className="max-w-[1100px] mx-auto px-6">
        <h1 className="text-2xl font-semibold text-center my-8">YOUR BAG</h1>

        {/* empty state */}
        <div className="flex flex-col items-center justify-center py-20">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p className="text-gray-500 mb-6">Your bag is empty</p>
          <Link to="/cotton-yoga-mats" className="text-sm font-semibold text-black underline">
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </div>
  );
}
