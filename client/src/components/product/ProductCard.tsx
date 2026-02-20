import { Product } from "@shared/schema";
import { Link } from "wouter";
import { Button } from "@/components/ui/button-custom";
import { useCartStore } from "@/hooks/use-cart";
import { ShoppingBag, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const images = (product.images as string[]) || [];
  const mainImage = images[0] || "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80"; // Fallback shoe image

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
      >
        <div className="aspect-[4/5] overflow-hidden bg-gray-50 relative">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          {product.featured && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
              Featured
            </div>
          )}
          <div className="absolute bottom-4 right-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <Button
              size="icon"
              className="rounded-full h-10 w-10 shadow-lg"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <span className="font-bold text-gray-900">
              ${(product.price / 100).toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-gray-500 line-clamp-1 mb-3">
            {product.description}
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-3 w-3 fill-yellow-400 text-yellow-400"
              />
            ))}
            <span className="text-xs text-gray-400 ml-1">(42)</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
