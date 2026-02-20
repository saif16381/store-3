import { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t py-12 bg-slate-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900">E-Shop</h3>
            <p className="text-slate-500 text-sm">Premium products for the modern lifestyle.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Shop</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>All Products</li>
              <li>Featured</li>
              <li>Categories</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Support</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>Contact Us</li>
              <li>Shipping Policy</li>
              <li>Returns</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Subscribe for updates and offers.</p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} E-Shop USA. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
