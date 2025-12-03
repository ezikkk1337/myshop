'use client';

import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import { useRouter } from 'next/navigation';
import ProductCard from "@/components/products/ProductCard";

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getAllProducts();
      setProducts(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8">Загрузка...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">Ошибка: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl text-black font-bold mb-6">Наши товары</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">Товаров пока нет</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product: any) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => router.push(`/products/${product.id}`)}
            />
          ))}
        </div>
      )}

      <h1 className="text-2xl text-black font-bold mt-12">
        1. Переделать авторизацию (сделать бэк для нее)
        2. Переделать кнопку "в корзину" на маленькой карточке товара
        </h1>
    </div>
  );
}
