'use client';

import Link from 'next/link';
import { ShoppingCart, MapPin, ChevronDown, LogOut } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';

type HeaderUser = {
  name?: string;
  role?: string;
  country?: string;
};

interface HeaderProps {
  user?: HeaderUser;
  onLogout?: () => void;
}


export default function Header({ user, onLogout }: HeaderProps) {
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-linear-to-br from-orange-500 to-orange-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-2xl font-bold text-neutral-900">FoodHub</span>
          </Link>

          {/* Location */}
          {/* <div className="hidden md:flex items-center gap-2 text-neutral-600">
            <MapPin size={18} />
            <span className="text-sm">Current location</span>
          </div> */}

          <div className="flex items-center gap-3">
            <Link href="/cart" className="relative">
              <div className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 px-4 py-2 rounded-lg transition-colors">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
            {user && onLogout ? (
              <div className="relative">
                <button
                  onClick={toggle}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer"
                >
                  {/* Circle Logo with First Letter */}
                  <div className="w-10 h-10 rounded-full border-3 border-neutral-300 bg-linear-to-br from-orange-500 to-orange-400 flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  {/* Role & Country */}
                  {/* <div className="text-left">
                    <p className="text-sm font-medium text-neutral-900">{user.name}</p>
                    <p className="text-xs text-neutral-600">
                      {user.role} • {user.country}
                    </p>
                  </div> */}

                  {/* <ChevronDown size={16} /> */}
                </button>
                {open && (
                  <div
                    className="absolute right-0 mt-2 w-36 rounded-lg border border-neutral-200 bg-white shadow-lg"
                    onMouseLeave={close}
                  >
                    <div className="px-4 py-3 border-b border-neutral-100">
                      <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                      <p className="text-xs text-neutral-600">
                        {user.role} • {user?.country ? user.country === 'India' ? '🇮🇳' : '🇺🇸' : ''}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        close();
                        onLogout();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Cart */}
          {/* <Link href="/cart" className="relative">
            <div className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 px-4 py-2 rounded-lg transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </Link> */}
        </div>
      </div>
    </header>
  );
}
