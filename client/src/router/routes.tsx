import { lazyWithRetry } from "./lazyWithRetry";

export const Home = lazyWithRetry(() => import("../pages/home/Home"));
export const ProductList = lazyWithRetry(() => import("../pages/products/ProductList"));
export const ProductDetail = lazyWithRetry(() => import("../pages/product-detail/ProductDetail"));
export const Cart = lazyWithRetry(() => import("../pages/cart/Cart"));
export const Checkout = lazyWithRetry(() => import("../pages/checkout/Checkout"));
export const Auth = lazyWithRetry(() => import("../pages/auth/Auth"));
export const Account = lazyWithRetry(() => import("../pages/account/Account"));

// Admin Pages
export const AdminDashboard = lazyWithRetry(() => import("../pages/admin/dashboard/Dashboard"));
export const AdminProducts = lazyWithRetry(() => import("../pages/admin/products/Products"));
export const AdminCategories = lazyWithRetry(() => import("../pages/admin/categories/Categories"));
export const AdminOrders = lazyWithRetry(() => import("../pages/admin/orders/Orders"));
