"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useGetProductByIdQuery } from "@/store/api/productApi";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data, isLoading, error } = useGetProductByIdQuery(
    params.id as string
  );

  const product = data?.product;

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ product, quantity }));
      router.push("/cart");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          Product not found
        </div>
      </div>
    );
  }

  const discount = product.discountedPrice
    ? Math.round(
        ((product.price - product.discountedPrice) / product.price) * 100
      )
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/products"
        className="text-blue-600 hover:text-blue-700 mb-4 inline-block">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mt-4">
        {/* Product Images */}
        <div>
          <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img
              src={product.images[selectedImage] || "/placeholder.png"}
              alt={product.title}
              className="w-full h-96 object-cover"
            />
            {discount > 0 && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
                {discount}% OFF
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-gray-200"
                  }`}>
                  <img
                    src={img}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
          {product.previewVideo && (
            <div className="mt-4">
              <video
                src={product.previewVideo}
                controls
                className="w-full rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {product.category}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                product.stock > 0
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of Stock"}
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            {product.discountedPrice ? (
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-blue-600">
                    ৳{product.discountedPrice}
                  </span>
                  <span className="text-2xl text-gray-500 line-through">
                    ৳{product.price}
                  </span>
                </div>
                {product.discountEndDate &&
                  new Date(product.discountEndDate) > new Date() && (
                    <p className="text-sm text-red-600 mt-2">
                      Offer ends:{" "}
                      {new Date(product.discountEndDate).toLocaleDateString()}
                    </p>
                  )}
              </div>
            ) : (
              <span className="text-4xl font-bold text-blue-600">
                ৳{product.price}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-600 whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Seller Info */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="font-semibold mb-2">Seller Information</h3>
            <p className="text-gray-600">
              Seller: {product.seller?.name || "Unknown"}
            </p>
          </div>

          {/* Quantity & Add to Cart */}
          {user?.role === "buyer" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold">
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(
                          1,
                          Math.min(product.stock, parseInt(e.target.value) || 1)
                        )
                      )
                    }
                    className="w-20 text-center border border-gray-300 rounded-lg py-2"
                  />
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold">
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition">
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          )}

          {!user && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="text-blue-800">
                <Link
                  href="/auth/login"
                  className="font-semibold hover:underline">
                  Login
                </Link>{" "}
                to add this product to your cart
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
