'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productService } from '@/services/productService';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.id) {
      loadProduct(params.id as string);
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

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Описание:</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description || 'Описание отсутствует'}
              </p>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}