"use client";

import { useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  useGetSellerOrdersQuery,
  useUpdateOrderStatusMutation,
} from "@/store/api/orderApi";

const statusColors: Record<string, string> = {
  pending_approval: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  out_for_delivery: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  rejected: "bg-red-100 text-red-800",
};

export default function SellerOrdersPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const { data, isLoading, error } = useGetSellerOrdersQuery(
    statusFilter ? { status: statusFilter as any } : {}
  );
  const [updateStatus] = useUpdateOrderStatusMutation();

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await updateStatus({ id: orderId, status: newStatus as any }).unwrap();
    } catch (err) {
      alert("Failed to update order status");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["seller"]}>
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
          </select>
        </div>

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
          <div className="text-center py-12 text-gray-500">No orders found</div>
        )}

        <div className="space-y-4">
          {data?.orders?.map((order: any) => (
            <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    Order #{order.orderNumber}
                  </h3>
                  <p className="text-sm text-gray-600">
                    From: {order.buyer?.name} ({order.buyer?.email})
                  </p>
                  <p className="text-sm text-gray-600">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    statusColors[order.status]
                  }`}>
                  {order.status.replace("_", " ").toUpperCase()}
                </span>
              </div>

              {/* Order Items */}
              <div className="border-t border-b py-4 my-4 space-y-3">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>
                      {item.title} x {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="text-sm">
                  <div className="font-semibold">Shipping Address:</div>
                  <div className="text-gray-600">
                    {order.shippingAddress.name}
                  </div>
                  <div className="text-gray-600">
                    {order.shippingAddress.phone}
                  </div>
                  <div className="text-gray-600">
                    {order.shippingAddress.address}
                  </div>
                </div>
                <div className="text-xl font-bold">
                  Total: ৳{order.totalAmount.toFixed(2)}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                {order.status === "pending_approval" && (
                  <>
                    <button
                      onClick={() =>
                        handleStatusUpdate(order._id, "processing")
                      }
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium">
                      Approve & Start Processing
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(order._id, "rejected")}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium">
                      Reject Order
                    </button>
                  </>
                )}
                {order.status === "processing" && (
                  <button
                    onClick={() =>
                      handleStatusUpdate(order._id, "out_for_delivery")
                    }
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-sm font-medium">
                    Mark as Out for Delivery
                  </button>
                )}
                {order.status === "out_for_delivery" && (
                  <button
                    onClick={() => handleStatusUpdate(order._id, "completed")}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium">
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
