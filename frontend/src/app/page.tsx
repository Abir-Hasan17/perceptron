import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to E-Commerce Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A full-stack e-commerce solution with multi-user support
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Buyer Portal */}
          <Link href="/buyer" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🛍️</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Buyer Portal
              </h2>
              <p className="text-gray-600 mb-4">
                Browse products, add to cart, and track your orders
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Start Shopping →
              </div>
            </div>
          </Link>

          {/* Seller Portal */}
          <Link href="/seller" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🏪</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Seller Portal
              </h2>
              <p className="text-gray-600 mb-4">
                Manage products, view orders, and track sales
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Manage Store →
              </div>
            </div>
          </Link>

          {/* Admin Portal */}
          <Link href="/admin" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Admin Portal
              </h2>
              <p className="text-gray-600 mb-4">
                Manage users, oversee platform, and view analytics
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Admin Panel →
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex gap-4">
            <Link
              href="/auth/login"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Login
            </Link>
            <Link
              href="/auth/register"
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
              Register
            </Link>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Platform Features
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-gray-600">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">For Buyers:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Browse and search products</li>
                <li>Add products to cart</li>
                <li>Place orders (Cash on Delivery)</li>
                <li>Track order status</li>
                <li>Leave product reviews</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">For Sellers:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Add/edit/delete products</li>
                <li>Upload product images and videos</li>
                <li>Manage orders</li>
                <li>Update order status</li>
                <li>View sales dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
