import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  icon: LucideIcon;
  name: string;
  itemCount: number;
  onClick?: () => void;
}

export function CategoryCard({ icon: Icon, name, itemCount, onClick }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">{name}</h3>
          <p className="text-sm text-gray-500">{itemCount} items</p>
        </div>
      </div>
    </button>
  );
}
