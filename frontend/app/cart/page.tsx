'use client';

import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-600 mb-4">Корзина пуста</p>
          <button
            onClick={() => router.push('/products')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Перейти к покупкам
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Корзина</h1>
          <button
            onClick={() => clearCart()}
            className="text-red-600 hover:text-red-700 text-sm"
          >
            Очистить корзину
          </button>
        </div>

        <div className="bg-white rounded-lg shadow">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex items-center gap-4 p-6 border-b last:border-b-0"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                {item.productImage ? (
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    📦
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.productName}</h3>
                <p className="text-gray-600 text-sm">
                  Цвет: {item.color} | Размер: {item.size}
                </p>
                <p className="text-blue-600 font-bold mt-1">{item.price} ₽</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                  disabled={item.quantity >= item.maxStock}
                  className="p-1 hover:bg-gray-100 rounded disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right w-24">
                <p className="font-bold">{item.price * item.quantity} ₽</p>
              </div>

              <button
                onClick={() => removeItem(item.variantId)}
                className="p-2 hover:bg-red-50 rounded text-red-600"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow mt-6 p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg">Итого:</span>
            <span className="text-3xl font-bold text-blue-600">
              {getTotalPrice()} ₽
            </span>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Оформить заказ
          </button>

          <button
            onClick={() => router.push('/products')}
            className="w-full mt-3 text-gray-600 hover:text-gray-800"
          >
            Продолжить покупки
          </button>
        </div>
      </div>
    </div>
  );
}