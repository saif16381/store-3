import { Switch, Route } from "wouter";
import { Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Loader2 } from "lucide-react";
import NotFound from "@/pages/not-found";
import MainLayout from "@/layouts/MainLayout";
import AdminLayout from "@/layouts/AdminLayout";

import {
  Home,
  ProductList,
  ProductDetail,
  Cart,
  Checkout,
  Auth,
  Account,
  AdminDashboard,
  AdminProducts,
  AdminCategories,
  AdminOrders
} from "./router/routes";

function LoadingFallback() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        {/* Admin Routes with AdminLayout */}
        <Route path="/admin">
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </Route>
        <Route path="/admin/products">
          <AdminLayout>
            <AdminProducts />
          </AdminLayout>
        </Route>
        <Route path="/admin/categories">
          <AdminLayout>
            <AdminCategories />
          </AdminLayout>
        </Route>
        <Route path="/admin/orders">
          <AdminLayout>
            <AdminOrders />
          </AdminLayout>
        </Route>

        {/* Store Routes with MainLayout */}
        <Route path="/">
          <MainLayout>
            <Home />
          </MainLayout>
        </Route>
        <Route path="/products">
          <MainLayout>
            <ProductList />
          </MainLayout>
        </Route>
        <Route path="/product/:id">
          <MainLayout>
            <ProductDetail />
          </MainLayout>
        </Route>
        <Route path="/cart">
          <MainLayout>
            <Cart />
          </MainLayout>
        </Route>
        <Route path="/checkout">
          <MainLayout>
            <Checkout />
          </MainLayout>
        </Route>
        <Route path="/auth/login">
          <MainLayout>
            <Auth />
          </MainLayout>
        </Route>
        <Route path="/auth/register">
          <MainLayout>
            <Auth />
          </MainLayout>
        </Route>
        <Route path="/account">
          <MainLayout>
            <Account />
          </MainLayout>
        </Route>
        
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
