'use client';

import { Product } from '@/src/types'; // Update to "@/src/types" if you use the src folder
import { useCart } from '@/src/Context/CartContext'; 
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();

  // Create a rule: Only products with an EVEN ID number get the discount.
  // This means about 50% of the items will show a discount badge.
  const hasDiscount = product.id % 2 === 0; 
  const originalPrice = (product.price * 1.2).toFixed(2);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    router.push('/cart');
  };

  return (
    <div className="group flex flex-col cursor-pointer">
      
      {/* IMAGE CONTAINER */}
      <div className="bg-[#F0EEED] rounded-[20px] p-4 sm:p-6 aspect-square relative flex items-center justify-center mb-3 sm:mb-4 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 left-4 right-4 bg-black text-white py-2 sm:py-2.5 rounded-full opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity font-medium text-xs sm:text-sm z-10"
        >
          Add to Cart
        </button>
      </div>

      {/* PRODUCT INFO & STARS */}
      <div>
        <h3 className="text-sm sm:text-lg font-bold text-black line-clamp-1 mb-1 sm:mb-2">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
          <div className="flex text-yellow-400 text-[10px] sm:text-sm gap-[1px]">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star-half-stroke"></i>
          </div>
          <span className="text-xs sm:text-sm text-black font-medium">
            {product.rating.rate}/<span className="text-gray-500">5</span>
          </span>
        </div>

        {/* PRICING */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="text-lg sm:text-2xl font-bold text-black">
            ${product.price.toFixed(2)}
          </span>
          
          {/* CONDITIONALLY SHOW DISCOUNT ONLY ON SOME ITEMS */}
          {hasDiscount && (
            <>
              <span className="text-sm sm:text-xl font-bold text-gray-400 line-through">
                ${originalPrice}
              </span>
              <span className="bg-red-100 text-red-500 text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                -20%
              </span>
            </>
          )}
        </div>
      </div>
      
    </div>
  );
}