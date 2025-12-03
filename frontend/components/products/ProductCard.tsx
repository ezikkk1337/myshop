'use client';

import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { ImageWithFallback } from "../ImageWithFallback";
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product, onClick }: any) {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addItem);

  const [isLiked, setIsLiked] = useState(false);
  const [variants, setVariants] = useState<any[]>(product.variants || []);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);
    

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 1200);
  }

  
  return (
    <div onClick={onClick} className="bg-white p-6 rounded-lg shadow cursor-pointer hover:shadow-xl transition-shadow">
      <div className="bg-white rounded-lg overflow-hidden group hover:shadow-lg transition-shadow">
        
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-700"}`} />
          </button>

          {showSuccess && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <div className="bg-white px-6 py-3 rounded-lg">
                <p>Добавлено в корзину!</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-4">
          <p className="text-sm text-gray-500">{product.category}</p>
          <h3 className="text-gray-900">{product.name}</h3>
          <p className="mb-4">{product.price.toLocaleString("ru-RU")} ₽</p>

          <button
            disabled={!selectedVariant}
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart(e);

              addToCart({
                variantId: selectedVariant.id,
                productId: product.id,
                productName: product.name,
                productImage: product.image_url,
                color: selectedVariant.color,
                size: selectedVariant.size,
                price: product.price,
                maxStock: selectedVariant.stock,
              });

              router.push('/cart');
            }}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
