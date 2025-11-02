"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  useGetAllUsersQuery,
  useUpdateUserStatusMutation,
} from "@/store/api/userApi";

export default function AdminDashboard() {
  const [roleFilter, setRoleFilter] = useState("");
  const { data, isLoading, error } = useGetAllUsersQuery(
    roleFilter ? { role: roleFilter as any } : {}
  );
  const [updateUserStatus] = useUpdateUserStatusMutation();

  const handleStatusChange = async (userId: string, newStatus: string) => {
    if (window.confirm(`Are you sure you want to ${newStatus} this user?`)) {
      try {
        await updateUserStatus({
          id: userId,
          status: newStatus as any,
        }).unwrap();
      } catch (err) {
        alert("Failed to update user status");
      }
    }
  };

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Filter */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Role
          </label>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            <option value="">All Users</option>
            <option value="buyer">Buyers</option>
            <option value="seller">Sellers</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
            Failed to load users
          </div>
        )}

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data?.users?.map((user: any) => (
                <tr key={user._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{user.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.status === "active"
                          ? "bg-green-100 text-green-800"
                          : user.status === "suspended"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {user.role !== "admin" && (
                      <div className="flex gap-2">
                        {user.status === "active" && (
                          <>
                            <button
                              onClick={() =>
                                handleStatusChange(user._id, "suspended")
                              }
                              className="text-yellow-600 hover:text-yellow-900">
                              Suspend
                            </button>
                            <button
                              onClick={() =>
                                handleStatusChange(user._id, "banned")
                              }
                              className="text-red-600 hover:text-red-900">
                              Ban
                            </button>
                          </>
                        )}
                        {user.status !== "active" && (
                          <button
                            onClick={() =>
                              handleStatusChange(user._id, "active")
                            }
                            className="text-green-600 hover:text-green-900">
                            Activate
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}
