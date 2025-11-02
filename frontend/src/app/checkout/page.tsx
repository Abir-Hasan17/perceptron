"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppSelector, useAppDispatch } from "@/store";
import { useCreateOrderMutation } from "@/store/api/orderApi";
import { clearCart } from "@/store/slices/cartSlice";

const checkoutSchema = z.object({
  shippingAddress: z.object({
    name: z.string().min(2, "Name is required"),
    phone: z.string().min(10, "Valid phone number required"),
    address: z.string().min(10, "Full address is required"),
  }),
  paymentMethod: z.enum(["cash_on_delivery", "bkash"]),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((state) => state.cart);
  const { user } = useAppSelector((state) => state.auth);
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingAddress: {
        name: user?.name || "",
        phone: user?.phone || "",
        address: user?.address || "",
      },
      paymentMethod: "cash_on_delivery",
    },
  });

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  // Group items by seller
  const itemsBySeller = items.reduce((acc, item) => {
    const sellerId =
      typeof item.product.seller === "string"
        ? item.product.seller
        : item.product.seller._id;
    if (!acc[sellerId]) {
      acc[sellerId] = [];
    }
    acc[sellerId].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      setError("");

      // Create separate orders for each seller
      const orders = Object.entries(itemsBySeller).map(
        ([sellerId, sellerItems]) => ({
          seller: sellerId,
          items: sellerItems.map((item) => ({
            product: item.product._id,
            title: item.product.title,
            price: item.product.discountedPrice || item.product.price,
            quantity: item.quantity,
            image: item.product.images[0],
          })),
          totalAmount: sellerItems.reduce(
            (sum, item) =>
              sum +
              (item.product.discountedPrice || item.product.price) *
                item.quantity,
            0
          ),
          shippingAddress: data.shippingAddress,
          paymentMethod: data.paymentMethod,
        })
      );

      // Create all orders
      for (const orderData of orders) {
        await createOrder(orderData).unwrap();
      }

      dispatch(clearCart());
      router.push("/buyer/orders");
    } catch (err: any) {
      setError(err?.data?.message || "Failed to place order");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register("shippingAddress.name")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.shippingAddress?.name && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.shippingAddress.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register("shippingAddress.phone")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.shippingAddress?.phone && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.shippingAddress.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Address *
                  </label>
                  <textarea
                    {...register("shippingAddress.address")}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.shippingAddress?.address && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.shippingAddress.address.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="cash_on_delivery"
                    {...register("paymentMethod")}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="font-semibold">Cash on Delivery</div>
                    <div className="text-sm text-gray-600">
                      Pay when you receive your order
                    </div>
                  </div>
                </label>

                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="bkash"
                    {...register("paymentMethod")}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="font-semibold">bKash</div>
                    <div className="text-sm text-gray-600">
                      Pay securely with bKash (Coming soon)
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg disabled:opacity-50">
              {isLoading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product._id} className="flex gap-3 text-sm">
                  <div className="w-16 h-16 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                    {item.product.images?.[0] && (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-grow">
                    <div className="font-medium line-clamp-2">
                      {item.product.title}
                    </div>
                    <div className="text-gray-600">
                      Qty: {item.quantity} × ৳
                      {item.product.discountedPrice || item.product.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">৳{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-blue-600">৳{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
