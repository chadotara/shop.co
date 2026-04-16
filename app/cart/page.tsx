'use client';

import { useCart } from '@/src/Context/CartContext';
import Link from 'next/link';
import Image from 'next/image';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  const deliveryFee = cartTotal > 0 ? 15 : 0;
  const discount = cartTotal * 0.20; // 20% fake discount
  const finalTotal = cartTotal - discount + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl font-black uppercase mb-6 text-black">Your Cart is Empty</h1>
        <Link href="/" className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition">
          Go back to shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <span className="text-black font-medium">Cart</span>
      </div>

      <h1 className="text-4xl font-black uppercase mb-8 text-black tracking-tight">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="w-full lg:w-2/3 border border-gray-200 rounded-[20px] p-4 sm:p-6">
          <ul className="divide-y divide-gray-200">
            {cart.map((item) => (
              <li key={item.id} className="py-6 flex gap-4 sm:gap-6">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F0EEED] rounded-xl p-2 relative flex-shrink-0">
                  <Image src={item.image} alt={item.title} fill className="object-contain mix-blend-multiply p-2" />
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-black line-clamp-1 sm:line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-gray-500 capitalize mt-1">Category: {item.category}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                      <TrashIcon className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-black">${item.price.toFixed(2)}</p>
                    <div className="flex items-center bg-[#F0F0F0] rounded-full px-4 py-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gray-600 hover:text-black">
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="mx-4 font-medium text-black">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gray-600 hover:text-black">
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3 border border-gray-200 rounded-[20px] p-6 h-fit">
          <h2 className="text-2xl font-bold text-black mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="font-bold text-black">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Discount (-20%)</span>
              <span className="font-bold text-red-500">-${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500 pb-6 border-b border-gray-200">
              <span>Delivery Fee</span>
              <span className="font-bold text-black">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-black text-xl font-bold pt-2">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition flex justify-center items-center gap-2">
            Go to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}