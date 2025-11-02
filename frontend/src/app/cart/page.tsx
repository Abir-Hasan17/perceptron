"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector, useAppDispatch } from "@/store";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/store/slices/cartSlice";

export default function CartPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((state) => state.cart);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded">
          Please{" "}
          <Link href="/auth/login" className="font-semibold underline">
            login
          </Link>{" "}
          to view your cart
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <Link
          href="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product._id}
              className="bg-white p-6 rounded-lg shadow-md flex gap-4">
              <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                {item.product.images?.[0] && (
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex-grow">
                <Link
                  href={`/products/${item.product._id}`}
                  className="text-lg font-semibold hover:text-blue-600">
                  {item.product.title}
                </Link>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                  {item.product.description}
                </p>
                <div className="mt-2">
                  {item.product.discountedPrice ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-blue-600">
                        ৳{item.product.discountedPrice}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        ৳{item.product.price}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xl font-bold text-blue-600">
                      ৳{item.product.price}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => dispatch(removeFromCart(item.product._id))}
                  className="text-red-600 hover:text-red-700 text-sm">
                  Remove
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          productId: item.product._id,
                          quantity: Math.max(1, item.quantity - 1),
                        })
                      )
                    }
                    className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded font-semibold">
                    -
                  </button>
                  <span className="w-12 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          productId: item.product._id,
                          quantity: Math.min(
                            item.product.stock,
                            item.quantity + 1
                          ),
                        })
                      )
                    }
                    disabled={item.quantity >= item.product.stock}
                    className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded font-semibold disabled:opacity-50">
                    +
                  </button>
                </div>

                <div className="text-lg font-bold">
                  ৳
                  {(
                    (item.product.discountedPrice || item.product.price) *
                    item.quantity
                  ).toFixed(2)}
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => dispatch(clearCart())}
            className="text-red-600 hover:text-red-700 text-sm font-medium">
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">৳{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Calculated at checkout</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">৳{total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => router.push("/checkout")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold mb-3">
              Proceed to Checkout
            </button>

            <Link
              href="/products"
              className="block text-center text-blue-600 hover:text-blue-700 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
