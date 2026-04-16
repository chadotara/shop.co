'use client';

import { useCart } from '@/src/Context/CartContext'; // Adjust to @/src/context... if needed
import Link from 'next/link';
import { TrashIcon } from '@heroicons/react/24/outline';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  // Calculate totals
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = subtotal * 0.2; // Simulating a 20% discount
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 min-h-[60vh]">
      {/* Breadcrumb */}
      <div className="text-gray-500 text-sm mb-6 flex gap-2">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <span className="text-black font-medium">Cart</span>
      </div>

      <h1 className="text-3xl sm:text-[40px] font-black uppercase tracking-tighter mb-8 text-black">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-[#F0F0F0] rounded-[20px]">
          <h2 className="text-2xl font-bold text-black mb-4">Your cart is empty</h2>
          <Link href="/#new-arrivals" className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left Side: Cart Items */}
          <div className="lg:w-2/3 border border-gray-200 rounded-[20px] p-4 sm:p-6 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 sm:gap-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                
                {/* IMAGE CONTAINER - FIXED FOR MOBILE */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F0EEED] rounded-xl flex items-center justify-center p-2 shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                {/* Item Details */}
                <div className="flex flex-col justify-between flex-1">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-bold text-black text-sm sm:text-lg line-clamp-1 sm:line-clamp-2">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">Size: <span className="text-gray-400">Large</span></p>
                      <p className="text-xs sm:text-sm text-gray-500">Color: <span className="text-gray-400">White</span></p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 p-1 shrink-0"
                    >
                      <TrashIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-lg sm:text-2xl font-bold text-black">
                      ${item.price.toFixed(2)}
                    </span>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center bg-[#F0F0F0] rounded-full px-3 py-1 sm:px-4 sm:py-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-lg sm:text-xl font-medium text-black px-2 hover:text-gray-500"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="text-sm sm:text-base font-medium text-black px-4">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-lg sm:text-xl font-medium text-black px-2 hover:text-gray-500"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Right Side: Order Summary */}
          <div className="lg:w-1/3">
            <div className="border border-gray-200 rounded-[20px] p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-black mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm sm:text-base mb-6">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-black font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Discount (-20%)</span>
                  <span className="text-red-500 font-bold">-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span className="text-black font-bold">${deliveryFee.toFixed(2)}</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-black text-lg sm:text-xl">
                  <span>Total</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="flex gap-2 mb-6">
                <div className="relative flex-1">
                  <i className="fa-solid fa-tag absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    placeholder="Add promo code" 
                    className="w-full bg-[#F0F0F0] rounded-full py-3 pl-10 pr-4 text-sm outline-none text-black"
                  />
                </div>
                <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition">
                  Apply
                </button>
              </div>

              <button className="w-full bg-black text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition">
                Go to Checkout <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}