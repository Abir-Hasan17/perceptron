"use client";

import { useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useGetBuyerOrdersQuery } from "@/store/api/orderApi";

const statusColors: Record<string, string> = {
  pending_approval: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  out_for_delivery: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  rejected: "bg-red-100 text-red-800",
};

const statusLabels: Record<string, string> = {
  pending_approval: "Pending Approval",
  processing: "Processing",
  out_for_delivery: "Out for Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
  rejected: "Rejected",
};

export default function BuyerOrdersPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const { data, isLoading, error } = useGetBuyerOrdersQuery(
    statusFilter ? { status: statusFilter as any } : undefined
  );

  return (
    <ProtectedRoute allowedRoles={["buyer"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        {/* Filter */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            <option value="">All Orders</option>
            <option value="pending_approval">Pending Approval</option>
            <option value="processing">Processing</option>
            <option value="out_for_delivery">Out for Delivery</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Orders List */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
            Failed to load orders
          </div>
        )}

        {data?.orders && data.orders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-semibold mb-4">No orders found</h2>
            <Link
              href="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-block">
              Start Shopping
            </Link>
          </div>
        )}

        <div className="space-y-4">
          {data?.orders?.map((order: any) => (
            <div
              key={order._id}
              className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      Order #{order.orderNumber}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        statusColors[order.status]
                      }`}>
                      {statusLabels[order.status]}
                    </span>
                    <Link
                      href={`/buyer/orders/${order._id}`}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View Details →
                    </Link>
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t pt-4 space-y-3">
                  {order.items.map((item: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity} × ৳{item.price}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          ৳{(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t mt-4 pt-4 flex justify-between items-center">
                  <div className="text-gray-600">
                    Seller: {order.seller?.name || "Unknown"}
                  </div>
                  <div className="text-xl font-bold">
                    Total: ৳{order.totalAmount.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
