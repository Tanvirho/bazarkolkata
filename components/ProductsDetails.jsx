import React from 'react';

export default function ProductsDetails({ productId, loading, product }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold animate-pulse">
          Loading product details...
        </p>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center mt-10">Product not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Left Column: Images */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full max-w-md h-[450px] flex items-center justify-center border rounded-xl overflow-hidden bg-white p-6">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full object-contain"
            />
          </div>
          <div className="flex gap-2 mt-4 self-start">
            <img
              src={product.image}
              alt="thumbnail"
              className="w-20 h-20 object-contain p-2 border border-[#e8c99a] rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="w-full md:w-1/2 space-y-5">
          <div>
            <p className="text-sm text-gray-300 uppercase tracking-widest">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-[#e8c99a]">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-2xl font-semibold text-green-700">
              ${product.price}
            </span>
            <div className="flex items-center text-sm text-yellow-500">
              <span>★ {product.rating?.rate}</span>
              <span className="ml-1 text-gray-400">
                ({product.rating?.count} reviews)
              </span>
            </div>
          </div>

          <p className="text-gray-400 leading-relaxed">{product.description}</p>

          <div className="pt-6 space-x-4">
            <button className="px-8 py-3 bg-[#e8c99a] text-black rounded-lg font-medium hover:bg-[#d4b88a] transition">
              Add to Cart
            </button>
            <button className="px-8 py-3 border border-gray-300 rounded-lg font-medium text-white hover:bg-gray-50 hover:text-black transition">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
