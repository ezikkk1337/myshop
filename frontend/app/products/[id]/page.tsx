'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productService } from '@/services/productService';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [variants, setVariants] = useState<any[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
<div className="min-h-screen bg-gray-100 p-8">
      <button
        onClick={() => router.push('/products')}
        className="mb-6 text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Назад к каталогу
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">

          <div className="bg-gray-200 rounded-lg flex items-center justify-center h-96">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="max-h-full object-contain"
              />
            ) : (
              <div className="text-gray-400 text-center">
                <p className="text-4xl mb-2">📦</p>
                <p>Изображение отсутствует</p>
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-blue-600">
                {product.price} ₽
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <span className="text-gray-600">Бренд:</span>
                <span className="ml-2 font-semibold">{product.brand}</span>
              </div>
              
              <div>
                <span className="text-gray-600">Категория:</span>
                <span className="ml-2 font-semibold">{product.category}</span>
              </div>
              
              <div>
                <span className="text-gray-600">Пол:</span>
                <span className="ml-2 font-semibold">
                  {product.gender === 'male' ? 'Мужская' : 
                   product.gender === 'female' ? 'Женская' : 'Унисекс'}
                </span>
              </div>
            </div>

            {variants.length > 0 && (
              <div className="mb-6 space-y-4">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Цвет:
                  </label>
                  <div className="flex gap-2">
                    {uniqueColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          const variant = getVariantByColorAndSize(
                            color,
                            selectedVariant?.size || uniqueSizes[0]
                          );
                          setSelectedVariant(variant || null);
                        }}
                        className={`px-4 py-2 border rounded-lg ${
                          selectedVariant?.color === color
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Размер:
                  </label>
                  <div className="flex gap-2">
                    {uniqueSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => {
                          const variant = getVariantByColorAndSize(
                            selectedVariant?.color || uniqueColors[0],
                            size
                          );
                          setSelectedVariant(variant || null);
                        }}
                        className={`px-4 py-2 border rounded-lg ${
                          selectedVariant?.size === size
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedVariant && (
                  <div>
                    <span className="text-gray-600">В наличии:</span>
                    <span className={`ml-2 font-semibold ${
                      selectedVariant.stock > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedVariant.stock > 0 
                        ? `${selectedVariant.stock} шт.` 
                        : 'Нет в наличии'}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Описание:</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description || 'Описание отсутствует'}
              </p>
            </div>

            <button 
              disabled={!selectedVariant || selectedVariant.stock === 0}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                selectedVariant && selectedVariant.stock > 0
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {selectedVariant && selectedVariant.stock > 0
                ? 'Добавить в корзину'
                : 'Нет в наличии'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}