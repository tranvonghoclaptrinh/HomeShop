import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
}

export function ReviewCard({ name, avatar, rating, review, date }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#F97316] rounded-full flex items-center justify-center text-white font-semibold text-lg">
          {avatar}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800">{name}</h4>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-200 text-gray-200'
            }`}
          />
        ))}
      </div>
      
      <p className="text-gray-700 text-sm leading-relaxed">{review}</p>
    </div>
  );
}
