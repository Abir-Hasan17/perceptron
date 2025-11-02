import { apiSlice } from "./apiSlice";

export type OrderStatus =
  | "pending_approval"
  | "processing"
  | "out_for_delivery"
  | "completed"
  | "cancelled"
  | "rejected";

export interface OrderItem {
  product: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface StatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  buyer: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  };
  seller: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  };
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
  };
  paymentMethod: "cash_on_delivery" | "bkash";
  paymentStatus: "pending" | "paid" | "failed";
  status: OrderStatus;
  statusHistory: StatusHistory[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  items: Array<{
    product: string;
    quantity: number;
  }>;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
  };
  paymentMethod: "cash_on_delivery" | "bkash";
}

export const orderApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<
      { message: string; order: Order },
      CreateOrderRequest
    >({
      query: (orderData) => ({
        url: "/orders",
        method: "POST",
        body: orderData,
      }),
      invalidatesTags: ["Order"],
    }),
    getBuyerOrders: builder.query<
      { orders: Order[] },
      { status?: OrderStatus } | void
    >({
      query: (params) => {
        if (!params) return "/orders/buyer/my-orders";
        return {
          url: "/orders/buyer/my-orders",
          params,
        };
      },
      providesTags: ["Order"],
    }),
    getSellerOrders: builder.query<
      { orders: Order[] },
      { status?: OrderStatus }
    >({
      query: (params) => ({
        url: "/orders/seller/my-orders",
        params,
      }),
      providesTags: ["Order"],
    }),
    getOrderById: builder.query<{ order: Order }, string>({
      query: (id) => `/orders/${id}`,
      providesTags: ["Order"],
    }),
    updateOrderStatus: builder.mutation<
      { message: string; order: Order },
      { id: string; status: OrderStatus; note?: string }
    >({
      query: ({ id, status, note }) => ({
        url: `/orders/${id}/status`,
        method: "PATCH",
        body: { status, note },
      }),
      invalidatesTags: ["Order"],
    }),
    getAllOrders: builder.query<
      { orders: Order[] },
      { status?: OrderStatus; seller?: string; buyer?: string }
    >({
      query: (params) => ({
        url: "/orders",
        params,
      }),
      providesTags: ["Order"],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetBuyerOrdersQuery,
  useGetSellerOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useGetAllOrdersQuery,
} = orderApi;
