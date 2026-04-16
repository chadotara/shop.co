'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#F0F0F0] pt-32 pb-10 relative mt-52"> {/* Increased mt-52 for top space */}
      
      {/* 1. NEWSLETTER BANNER - Overlaps the top edge */}
      <div className="max-w-7xl mx-auto px-4 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
        <div className="bg-black rounded-[20px] p-8 md:p-12 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-xl">
          <h2 className="text-white text-3xl md:text-[40px] font-black uppercase leading-[1.1] tracking-tighter max-w-lg">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="w-full lg:w-auto flex flex-col gap-3">
            <div className="relative">
              <i className="fa-regular fa-envelope text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"></i>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full  bg-white text-black lg:w-80 rounded-full py-3.5 pl-12 pr-6 text-sm outline-none text-black" 
              />
            </div>
            <button className="w-full lg:w-80 bg-white text-black font-bold py-3.5 rounded-full hover:bg-gray-200 transition text-sm">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-15">
        {/* 2. MAIN FOOTER CONTENT (4 COLUMNS) */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10 border-b border-gray-200 pb-12">
          
          {/* BRAND COLUMN */}
          <div className="col-span-2">
            <h3 className="text-3xl font-black mb-6 text-black tracking-tighter">SHOP.CO</h3>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed mb-6">
              We have clothes that suit your style and which you're proud to wear. From women to men.
            </p>
            
            {/* SOCIAL ICONS - FONT AWESOME */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i className="fa-brands fa-twitter text-xs"></i>
              </div>
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition cursor-pointer border border-black">
                <i className="fa-brands fa-facebook-f text-xs"></i>
              </div>
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i className="fa-brands fa-instagram text-xs"></i>
              </div>
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i className="fa-brands fa-github text-xs"></i>
              </div>
            </div>
          </div>

          {/* COLUMN 1 */}
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-[0.2em] text-sm text-black">Company</h4>
            <ul className="text-gray-500 text-sm space-y-4 font-medium">
              <li><Link href="/#">About</Link></li>
              <li><Link href="/#">Features</Link></li>
              <li><Link href="/#">Works</Link></li>
              <li><Link href="/#">Career</Link></li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-[0.2em] text-sm text-black">Help</h4>
            <ul className="text-gray-500 text-sm space-y-4 font-medium">
              <li><Link href="/#">Customer Support</Link></li>
              <li><Link href="/#">Delivery Details</Link></li>
              <li><Link href="/#">Terms & Conditions</Link></li>
              <li><Link href="/#">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-[0.2em] text-sm text-black">FAQ</h4>
            <ul className="text-gray-500 text-sm space-y-4 font-medium">
              <li><Link href="/#">Account</Link></li>
              <li><Link href="/#">Manage Deliveries</Link></li>
              <li><Link href="/#">Orders</Link></li>
              <li><Link href="/#">Payments</Link></li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-[0.2em] text-sm text-black">Resources</h4>
            <ul className="text-gray-500 text-sm space-y-4 font-medium">
              <li><Link href="/#">Free eBooks</Link></li>
              <li><Link href="/#">Development Tutorial</Link></li>
              <li><Link href="/#">How to - Blog</Link></li>
              <li><Link href="/#">Youtube Playlist</Link></li>
            </ul>
          </div>
        </div>

       {/* BOTTOM BAR - PAYMENT IMAGES */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm font-medium">
          <p>Shop.co © 2000-2023, All Rights Reserved</p>
          <div className="flex gap-2 items-center">
            {/* Payment Badges (Styled to look like images) */}
            <div className="bg-white px-2.5 py-1 rounded-md border border-gray-100 flex items-center justify-center">
                <span className="text-blue-800 font-extrabold italic text-[10px]">VISA</span>
            </div>
            <div className="bg-white px-2.5 py-1 rounded-md border border-gray-100 flex items-center justify-center">
                <span className="text-orange-500 font-bold text-[10px]">MasterCard</span>
            </div>
            <div className="bg-white px-2.5 py-1 rounded-md border border-gray-100 flex items-center justify-center">
                <span className="text-blue-500 font-bold text-[10px]">PayPal</span>
            </div>
            <div className="bg-white px-2.5 py-1 rounded-md border border-gray-100 flex items-center justify-center">
                <span className="text-black font-bold text-[10px]">Pay</span>
            </div>
            <div className="bg-white px-2.5 py-1 rounded-md border border-gray-100 flex items-center justify-center">
                <span className="text-red-600 font-bold text-[10px]">GPay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}