'use client';

import Link from 'next/link';
import { useCart } from "@/src/Context/CartContext";
import { ShoppingCartIcon, UserIcon, MagnifyingGlassIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="w-full bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-2xl sm:text-3xl font-black tracking-tighter text-black">SHOP.CO</Link>
          </div>

          <div className="hidden lg:flex items-center space-x-6 text-black font-medium">
            <Link href="/#dress-style" className="flex items-center gap-1 hover:opacity-60">Shop <ChevronDownIcon className="w-4 h-4"/></Link>
            <Link href="/#top-selling" className="hover:opacity-60">On Sale</Link>
            <Link href="/#new-arrivals" className="hover:opacity-60">New Arrivals</Link>
            <Link href="/#brands" className="hover:opacity-60">Brands</Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg bg-[#F0F0F0] rounded-full px-4 py-2.5 items-center">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 mr-2" />
            <input type="text" placeholder="Search for products..." className="bg-transparent outline-none w-full text-sm" />
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative text-black">
              <ShoppingCartIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <UserIcon className="w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </div>
    </header>
  );
}