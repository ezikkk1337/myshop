'use client';

import { ShoppingBag, Search, User, Heart, LogOut } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import SearchBar from './SearchBar';

export default function Header() {
  const router = useRouter();
  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl text-black tracking-tight cursor-pointer" onClick={() => router.push('/')}>
              FASHION STORE
            </h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-black transition-colors">
              Бренды
            </a>
            <a href="/products" className="text-gray-700 hover:text-black transition-colors">
              Товары
            </a>
            <a href="#" className="text-gray-700 hover:text-black transition-colors">
              Распродажа
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <SearchBar />

            {isAuthenticated && user ? (
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Heart className="w-5 h-5 text-gray-700" />
                </button>

              <button
              onClick={() => router.push('/cart')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5 text-gray-700" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
              </button>


                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">
                    {user.first_name || user.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    title="Выйти"
                  >
                    <LogOut className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => router.push('/auth/login')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <User className="w-5 h-5 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}