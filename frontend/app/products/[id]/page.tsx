'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productService } from '@/services/productService';
import { useCartStore } from '@/store/useCartStore';
import { Heart } from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addItem);
  const [product, setProduct] = useState<any>(null);
  const [variants, setVariants] = useState<any[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadProduct(params.id as string);
        loadVariants(params.id as string);
    }
  }, [params.id]);

  const loadProduct = async (id: string) => {
    try {
      setLoading(true);
      const data = await productService.getProductById(id);
      setProduct(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

   const loadVariants = async (id: string) => {
    try {
      const data = await productService.getProductVariants(id);
      setVariants(data || []);
      if (data && data.length > 0) {
        setSelectedVariant(data[0]);
      }
    } catch (err: any) {
      console.error('Failed to load variants:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">Загрузка...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-xl mb-4">Товар не найден</p>
          <button
            onClick={() => router.push('/products')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Вернуться к каталогу
          </button>
        </div>
      </div>
    );
  }

  const uniqueColors = [...new Set(variants.map(v => v.color))];
  const uniqueSizes = [...new Set(variants.map(v => v.size))];
  const getVariantByColorAndSize = (color: string, size: string) => {
    return variants.find(v => v.color === color && v.size === size);
  }

  return (
  <div className="min-h-screen bg-gray-100 p-6 md:p-10">

    {/* Назад */}
    <button
      onClick={() => router.push('/products')}
      className="mb-6 text-black hover:text-gray-700 flex items-center gap-2"
    >
      ← Назад к каталогу
    </button>

    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-10">

      {/* Фото товара */}
      <div className="relative rounded-xl overflow-hidden bg-gray-100 aspect-[3/4] group">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Сердце */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-6 h-6 ${
              isLiked ? "fill-red-500 text-red-500" : "text-gray-700"
            }`}
          />
        </button>
      </div>

      {/* Контент */}
      <div className="flex flex-col justify-between">

        <div>
          <h1 className="text-3xl font-semibold mb-2 text-gray-900">{product.name}</h1>
          <p className="text-gray-500 text-sm mb-4">{product.category}</p>

          <div className="text-4xl font-bold mb-8">
            {product.price.toLocaleString("ru-RU")} ₽
          </div>

          {/* Варианты */}
          {variants.length > 0 && (
            <div className="space-y-6 mb-6">

              {/* Цвет */}
              <div>
                <p className="text-sm text-gray-600 mb-2">Цвет:</p>
                <div className="flex flex-wrap gap-2">
                  {uniqueColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        const variant = getVariantByColorAndSize(
                          color,
                          selectedVariant?.size || uniqueSizes[0]
                        );
                        setSelectedVariant(variant);
                      }}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        selectedVariant?.color === color
                          ? "border-black bg-black text-white"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Размер */}
              <div>
                <p className="text-sm text-gray-600 mb-2">Размер:</p>
                <div className="flex flex-wrap gap-2">
                  {uniqueSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        const variant = getVariantByColorAndSize(
                          selectedVariant?.color || uniqueColors[0],
                          size
                        );
                        setSelectedVariant(variant);
                      }}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        selectedVariant?.size === size
                          ? "border-black bg-black text-white"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Наличие */}
              {selectedVariant && (
                <p className="text-sm text-gray-600">
                  В наличии:{" "}
                  <span
                    className={`font-semibold ${
                      selectedVariant.stock > 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {selectedVariant.stock > 0
                      ? `${selectedVariant.stock} шт.`
                      : "Нет в наличии"}
                  </span>
                </p>
              )}
            </div>
          )}

          {/* Описание */}
          <div className="mt-8">
            <h3 className="font-semibold mb-2 text-gray-800">Описание:</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || "Описание отсутствует"}
            </p>
          </div>
        </div>

        {/* Кнопка В корзину */}
        <button
          disabled={!selectedVariant || selectedVariant.stock === 0}
          onClick={() => {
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
            router.push("/cart");
          }}
          className={`mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition ${
            !selectedVariant || selectedVariant.stock === 0
              ? "opacity-50 cursor-not-allowed"
              : ""
          }`}
        >
          {selectedVariant?.stock > 0 ? "Добавить в корзину" : "Нет в наличии"}
        </button>
      </div>
    </div>
  </div>
);
}