'use client';

import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import { useRouter } from 'next/navigation'; 


export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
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
      <h1 className="text-3xl font-bold mb-6">Товары</h1>
      
      {products.length === 0 ? (
        <p className="text-gray-600">Товаров пока нет</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product: any) => (
            <div 
              key={product.id} 
              onClick={() => router.push(`/products/${product.id}`)}  // ← добавь
              className="bg-white p-6 rounded-lg shadow cursor-pointer hover:shadow-xl transition-shadow"  // ← добавь cursor-pointer и hover
            >
              <h2 className="text-xl font-bold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-2">{product.description}</p>
              <p className="text-lg font-bold text-blue-600">{product.price} ₽</p>
              <p className="text-sm text-gray-500">{product.brand}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}