"use client";

import { useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  useGetSellerProductsQuery,
  useDeleteProductMutation,
} from "@/store/api/productApi";

export default function SellerProductsPage() {
  const { data, isLoading, error } = useGetSellerProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        setDeletingId(id);
        await deleteProduct(id).unwrap();
      } catch (err) {
        alert("Failed to delete product");
      } finally {
        setDeletingId(null);
      }
    }
  };

  return (
    <ProtectedRoute allowedRoles={["seller"]}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Products</h1>
          <Link
            href="/seller/products/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
            + Add New Product
          </Link>
        </div>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
            Failed to load products
          </div>
        )}

        {data?.products && data.products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-semibold mb-4">No products yet</h2>
            <Link
              href="/seller/products/new"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-block">
              Add Your First Product
            </Link>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.products?.map((product: any) => (
            <div
              key={product._id}
              className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 bg-gray-200">
                {product.images?.[0] && (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {product.discountedPrice && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                    {Math.round(
                      ((product.price - product.discountedPrice) /
                        product.price) *
                        100
                    )}
                    % OFF
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mb-3">
                  <div>
                    {product.discountedPrice ? (
                      <>
                        <span className="text-xl font-bold text-blue-600">
                          ৳{product.discountedPrice}
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ৳{product.price}
                        </span>
                      </>
                    ) : (
                      <span className="text-xl font-bold text-blue-600">
                        ৳{product.price}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  <div>Stock: {product.stock}</div>
                  <div>Category: {product.category}</div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/seller/products/${product._id}/edit`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-center text-sm font-medium">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product._id, product.title)}
                    disabled={deletingId === product._id}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md text-sm font-medium disabled:opacity-50">
                    {deletingId === product._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
