'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/src/Context/CartContext'; // Adjust path to @/src/context... if using src folder
import { ShoppingCartIcon, UserIcon, MagnifyingGlassIcon, ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const { cart } = useCart();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // This makes the search bar work when the user presses Enter
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigates to a search page (e.g. /search?q=shirt)
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="w-full">
      {/* Top Black Promotional Banner */}
      <div className="bg-black text-white text-xs sm:text-sm text-center py-2 px-4 font-light relative flex justify-center items-center">
        <span>Sign up and get 20% off to your first order. <Link href="/#new-arrivals" className="underline font-medium hover:text-gray-300">Sign Up Now</Link></span>
        <button className="absolute right-4 text-white hover:text-gray-300 hidden sm:block">
          <XMarkIcon className="w-4 h-4" />
        </button>
      </div>

      <nav className="bg-white sticky top-0 z-50 py-4 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4 sm:gap-6">
            
            {/* Logo & Mobile Hamburger Menu */}
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-black">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <Link href="/" className="text-2xl sm:text-3xl font-black tracking-tighter text-black">SHOP.CO</Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 text-black font-medium">
              <Link href="/#dress-style" className="flex items-center gap-1 hover:text-gray-600">Shop <ChevronDownIcon className="w-4 h-4"/></Link>
              <Link href="/#top-selling" className="hover:text-gray-600">On Sale</Link>
              <Link href="/#new-arrivals" className="hover:text-gray-600">New Arrivals</Link>
              <Link href="/#brands" className="hover:text-gray-600">Brands</Link>
            </div>

            {/* FUNCTIONAL SEARCH BAR */}
            <form 
              onSubmit={handleSearch} 
              className="hidden lg:flex flex-1 max-w-lg bg-[#F0F0F0] rounded-full px-4 py-2.5 items-center text-gray-500 focus-within:ring-1 focus-within:ring-gray-300 transition"
            >
              <button type="submit" className="hover:text-black transition">
                <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
              </button>
              <input 
                type="text" 
                placeholder="Search for products..." 
                className="bg-transparent outline-none w-full text-black placeholder-gray-500" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {/* Icons (Search Mobile, Cart, User) */}
            <div className="flex items-center space-x-4 sm:space-x-5">
              <button className="text-black hover:text-gray-600 transition lg:hidden">
                <MagnifyingGlassIcon className="w-6 h-6" />
              </button>
              
              <Link href="/cart" className="relative text-black hover:text-gray-600 transition">
                <ShoppingCartIcon className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-black text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">{totalItems}</span>
                )}
              </Link>
              
              {/* FIXED: User Icon is now strictly black */}
              <button className="text-black hover:text-gray-600 transition">
                <UserIcon className="w-6 h-6 text-black" />
              </button>
            </div>

          </div>
        </div>
      </nav>
    </header>
  );
}