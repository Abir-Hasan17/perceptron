import { apiSlice } from "./apiSlice";
import { User } from "./authApi";

export interface UsersResponse {
  users: User[];
}

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<
      UsersResponse,
      { role?: string; status?: string; search?: string }
    >({
      query: (params) => ({
        url: "/users",
        params,
      }),
      providesTags: ["User"],
    }),
    getUserById: builder.query<{ user: User }, string>({
      query: (id) => `/users/${id}`,
      providesTags: ["User"],
    }),
    updateUserStatus: builder.mutation<
      { message: string; user: User },
      { id: string; status: "active" | "suspended" | "banned" }
    >({
      query: ({ id, status }) => ({
        url: `/users/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["User"],
    }),
    updateProfile: builder.mutation<
      { message: string; user: User },
      { name?: string; phone?: string; address?: string }
    >({
      query: (data) => ({
        url: "/users/profile/me",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User", "Auth"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useUpdateUserStatusMutation,
  useUpdateProfileMutation,
} = userApi;
