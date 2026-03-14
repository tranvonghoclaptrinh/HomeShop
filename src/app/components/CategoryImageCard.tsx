interface CategoryImageCardProps {
  image: string;
  name: string;
  itemCount: number;
  onClick?: () => void;
}

export function CategoryImageCard({ image, name, itemCount, onClick }: CategoryImageCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative h-80 rounded-3xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Dark Gradient Overlay - Enhanced for better readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
      
      {/* Content - Center aligned */}
      <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
        <p className="text-white/90 text-sm font-medium">{itemCount} items</p>
      </div>
    </button>
  );
}