'use client';

import React, { useRef, useEffect, useState } from 'react';
import ProductCard from "@/src/Components/ProductCard"; // Use "@/src/components..." if your folder is named src
import { Product } from "@/src/types";
import Link from "next/link";

const REVIEWS = [
  {
    id: 1,
    name: "Sarah M.",
    text: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\"",
  },
  {
    id: 2,
    name: "Alex K.",
    text: '"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable."',
  },
  {
    id: 3,
    name: "James L.",
    text: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co.\"",
  },
  {
    id: 4,
    name: "Mooen H.",
    text: '"The customer service was incredible, and the fit of the clothes is perfect. I\'ve recommended Shop.co to all my friends and family!"',
  },
  {
    id: 5,
    name: "Samantha D.",
    text: '"I love how easy it was to find exactly what I was looking for. The website is intuitive and the delivery was much faster than I expected."',
  },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 50)));
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftPos(scrollRef.current.scrollLeft);
  };

  const handleMouseLeaveOrUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; 
    scrollRef.current.scrollLeft = scrollLeftPos - walk;
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="bg-[#F2F0F1] w-full pt-10 lg:pt-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center relative">
          <div className="md:w-1/2 md:pr-10 z-10 pb-10">
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-black leading-[1.05] text-black mb-6 uppercase tracking-tight">
              Find clothes
              <br />
              that matches
              <br />
              your style
            </h1>
            <p className="text-gray-500 mb-8 max-w-md text-sm sm:text-base leading-relaxed">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>
            <Link
              href="#new-arrivals"
              className="inline-block w-full sm:w-auto text-center bg-black text-white px-14 py-4 rounded-full font-medium hover:bg-gray-800 transition"
            >
              Shop Now
            </Link>

            <div className="flex flex-wrap md:flex-nowrap justify-between gap-y-6 md:gap-8 mt-12 w-full max-w-lg text-center sm:text-left">
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-black">200+</p>
                <p className="text-xs text-gray-500">International Brands</p>
              </div>
              <div className="sm:border-l border-gray-300 sm:pl-8">
                <p className="text-3xl sm:text-4xl font-bold text-black">2,000+</p>
                <p className="text-xs text-gray-500">High-Quality Products</p>
              </div>
              <div className="sm:border-l border-gray-300 sm:pl-8 w-full sm:w-auto">
                <p className="text-3xl sm:text-4xl font-bold text-black">30,000+</p>
                <p className="text-xs text-gray-500">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full h-[450px] sm:h-[600px] relative mt-8 md:mt-0 overflow-visible flex items-end justify-center">
            <img
              src="https://img.icons8.com/ios-filled/100/000000/sparkling.png"
              className="absolute top-10 right-0 lg:-right-4 w-16 lg:w-24 z-20 pointer-events-none"
              alt="star"
            />
            <img
              src="https://img.icons8.com/ios-filled/100/000000/sparkling.png"
              className="absolute top-1/2 left-4 w-8 lg:w-12 z-20 pointer-events-none"
              alt="star"
            />
            <img
              src="/b26fea69ccfd8aa5825862cdb9604a4fb4930464.jpg"
              alt="Fashion Banner"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Brands Bar */}
      <div id="brands" className="bg-black w-full py-8 text-white flex justify-center gap-8 sm:gap-16 flex-wrap uppercase font-serif text-2xl sm:text-3xl px-4 scroll-mt-24">
        <span>Versace</span> <span>Zara</span> <span>Gucci</span> <span>Prada</span> <span>Calvin Klein</span>
      </div>

      {/* New Arrivals (MOBILE CAROUSEL / DESKTOP GRID) */}
      <section id="new-arrivals" className="max-w-7xl mx-auto px-4 py-16 scroll-mt-20">
        <h2 className="text-3xl sm:text-5xl font-black text-center mb-12 uppercase tracking-tighter text-black">
          New Arrivals
        </h2>
        {/* Changed to flex on mobile, grid on sm+ */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {products.slice(0, 4).map((p) => (
            <div key={p.id} className="min-w-[240px] shrink-0 sm:min-w-0 sm:shrink snap-start">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div className="text-center mt-10  border-b border-gray-200 pb-10">
          <button className="px-16 py-3 border border-gray-200 rounded-full text-black font-medium hover:bg-gray-50 transition w-full sm:w-auto">View All</button>
        </div>
      </section>

      {/* Top Selling (MOBILE CAROUSEL / DESKTOP GRID) */}
      <section id="top-selling" className="max-w-7xl mx-auto px-4 pb-16 scroll-mt-20">
        <h2 className="text-3xl sm:text-5xl font-black text-center mb-12 uppercase tracking-tighter text-black">
          Top Selling
        </h2>
        {/* Changed to flex on mobile, grid on sm+ */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {products.slice(15, 19).map((p) => (
            <div key={p.id} className="min-w-[240px] shrink-0 sm:min-w-0 sm:shrink snap-start">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="px-16 py-3 border border-gray-200 rounded-full text-black font-medium hover:bg-gray-50 transition w-full sm:w-auto">View All</button>
        </div>
      </section>

      {/* Browse By Dress Style */}
      <section id="dress-style" className="max-w-7xl mx-auto px-4 py-16 scroll-mt-20">
        <div className="bg-[#F0F0F0] rounded-[40px] p-6 sm:p-16">
          <h2 className="text-2xl sm:text-5xl font-black text-center text-black mb-12 uppercase tracking-tighter">
            Browse By Dress Style
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="md:col-span-1 h-[200px] sm:h-[280px] relative rounded-[20px] overflow-hidden bg-white group">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover object-center opacity-95 group-hover:scale-105 transition duration-500" alt="Casual" />
              <h3 className="absolute top-6 left-6 text-2xl font-bold text-black bg-white/80 px-3 py-1 rounded-lg">Casual</h3>
            </div>
            <div className="md:col-span-2 h-[200px] sm:h-[280px] relative rounded-[20px] overflow-hidden bg-white group">
              <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover object-top opacity-95 group-hover:scale-105 transition duration-500" alt="Formal" />
              <h3 className="absolute top-6 left-6 text-2xl font-bold text-black bg-white/80 px-3 py-1 rounded-lg">Formal</h3>
            </div>
            <div className="md:col-span-2 h-[200px] sm:h-[280px] relative rounded-[20px] overflow-hidden bg-white group">
              <img src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover object-top opacity-95 group-hover:scale-105 transition duration-500" alt="Party" />
              <h3 className="absolute top-6 left-6 text-2xl font-bold text-black bg-white/80 px-3 py-1 rounded-lg">Party</h3>
            </div>
            <div className="md:col-span-1 h-[200px] sm:h-[280px] relative rounded-[20px] overflow-hidden bg-white group">
              <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover object-center opacity-95 group-hover:scale-105 transition duration-500" alt="Gym" />
              <h3 className="absolute top-6 left-6 text-2xl font-bold text-black bg-white/80 px-3 py-1 rounded-lg">Gym</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Happy Customers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  pt-10 relative">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-black">
            OUR HAPPY CUSTOMERS
          </h2>

          <div className="flex gap-4 text-2xl">
            <button
              onClick={() => scroll("left")}
              className="text-black hover:text-gray-400 p-2 outline-none"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button
              onClick={() => scroll("right")}
              className="text-black hover:text-gray-400 p-2 outline-none"
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeaveOrUp}
            onMouseUp={handleMouseLeaveOrUp}
            onMouseMove={handleMouseMove}
            className={`flex gap-6 overflow-x-auto pb-6 select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="min-w-[100%] sm:min-w-[calc(33.333%-16px)] border border-gray-200 rounded-[20px] p-8 bg-white"
              >
                <div className="flex text-yellow-400 text-base mb-4 gap-1">
                  <i className="fa-regular fa-star"></i>
                  <i className="fa-regular fa-star"></i>
                  <i className="fa-regular fa-star"></i>
                  <i className="fa-regular fa-star"></i>
                  <i className="fa-regular fa-star"></i>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-black text-lg">
                    {review.name}
                  </span>
                  <i className="fa-solid fa-circle-check text-green-500 text-sm"></i>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed pointer-events-none">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}