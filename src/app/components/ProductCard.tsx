import { Star, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  onAddToCart?: () => void;
}

export function ProductCard({ 
  image, 
  name, 
  price, 
  originalPrice,
  rating, 
  reviews,
  onAddToCart 
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500 group">
      <div className="relative overflow-hidden bg-gray-50">
        <ImageWithFallback 
          src={image} 
          alt={name}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {originalPrice && (
          <div className="absolute top-4 right-4 bg-[#F97316] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-gray-800 font-semibold mb-3 line-clamp-2 h-12 text-lg">{name}</h3>
        
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'fill-gray-200 text-gray-200'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">({reviews})</span>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-3xl font-bold text-gray-900">${price}</span>
          {originalPrice && (
            <span className="text-base text-gray-400 line-through">${originalPrice}</span>
          )}
        </div>
        
        <button
          onClick={onAddToCart}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 px-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
        >
          <ShoppingCart className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}