import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductCard } from './components/ProductCard';
import { CategoryImageCard } from './components/CategoryImageCard';
import { HeroBanner } from './components/HeroBanner';
import { ReviewCard } from './components/ReviewCard';
import { 
  ArrowRight,
  Clock,
  Zap,
  Shield,
  TrendingUp,
  Package
} from 'lucide-react';

const categories = [
  { 
    name: 'Kitchen Appliances', 
    itemCount: 245,
    image: 'https://images.unsplash.com/photo-1773098587137-1a62971cfedb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYXBwbGlhbmNlcyUyMHN0b3ZlJTIwcmVmcmlnZXJhdG9yfGVufDF8fHx8MTc3MzQ5NjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    name: 'Cleaning Tools', 
    itemCount: 189,
    image: 'https://images.unsplash.com/photo-1758523670739-0d26a3ee976d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbmluZyUyMHN1cHBsaWVzJTIwdmFjdXVtJTIwbW9kZXJufGVufDF8fHx8MTc3MzQ5NjM0OHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    name: 'Smart Home Devices', 
    itemCount: 156,
    image: 'https://images.unsplash.com/photo-1739083168122-f1f59db99e78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9uJTIwZGV2aWNlc3xlbnwxfHx8fDE3NzM0MjAxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    name: 'Bathroom Accessories', 
    itemCount: 98,
    image: 'https://images.unsplash.com/photo-1761353855019-05f2f3ed9c43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMG1vZGVybiUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc3MzQ5NjM0OHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    name: 'Lighting', 
    itemCount: 167,
    image: 'https://images.unsplash.com/photo-1693691469493-cec106bc9805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaWdodGluZyUyMGZpeHR1cmVzJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDE0ODEyfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    name: 'Storage Solutions', 
    itemCount: 134,
    image: 'https://images.unsplash.com/photo-1765277789203-b26f51b78f47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwc3RvcmFnZSUyMG9yZ2FuaXphdGlvbiUyMHNoZWx2ZXN8ZW58MXx8fHwxNzczNDk2MzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

const featuredProducts = [
  {
    id: 1,
    name: 'Professional Blender Pro 3000',
    price: 129.99,
    originalPrice: 199.99,
    rating: 4.5,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1761953881694-b98b238f87bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlJTIwYmxlbmRlcnxlbnwxfHx8fDE3NzM0MTQ4NTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Smart Vacuum Cleaner V8',
    price: 299.99,
    rating: 5,
    reviews: 521,
    image: 'https://images.unsplash.com/photo-1762859731349-c9ff2808b672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWN1dW0lMjBjbGVhbmVyJTIwaG9tZXxlbnwxfHx8fDE3NzM0OTU4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Voice Assistant Speaker Hub',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1752955471067-294a5de5bf48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBkZXZpY2UlMjBzcGVha2VyfGVufDF8fHx8MTc3MzQwNjI5OXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Premium Espresso Coffee Maker',
    price: 449.99,
    rating: 5,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1741113937337-1d0273bf941d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWNoaW5lJTIwZXNwcmVzc28lMjBlbnwxfHx8fDE3NzM0MjgyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

const flashSaleProducts = [
  {
    id: 5,
    name: 'HEPA Air Purifier Pro',
    price: 179.99,
    originalPrice: 299.99,
    rating: 5,
    reviews: 445,
    image: 'https://images.unsplash.com/photo-1768471569643-717e823b5f9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBwdXJpZmllciUyMGhvbWV8ZW58MXx8fHwxNzczNDk1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Front Load Washing Machine',
    price: 599.99,
    originalPrice: 899.99,
    rating: 4,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1761079976271-3a78f547ca67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMG1vZGVybnxlbnwxfHx8fDE3NzMzOTc1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 7,
    name: 'Stainless Steel Electric Kettle',
    price: 39.99,
    originalPrice: 59.99,
    rating: 5,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1763616828279-03571d453e63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGtldHRsZSUyMGtpdGNoZW58ZW58MXx8fHwxNzczNDk1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 8,
    name: 'Digital Microwave Oven',
    price: 149.99,
    originalPrice: 229.99,
    rating: 4,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1608384156808-418b5c079968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3dhdmUlMjBvdmVuJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NzM0MjM5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

const bestSellers = [
  {
    id: 9,
    name: 'Robot Vacuum Cleaner',
    price: 249.99,
    rating: 5,
    reviews: 1203,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMHZhY3V1bSUyMGNsZWFuZXJ8ZW58MXx8fHwxNzczNDAzNDY5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 10,
    name: 'Multi-Function Food Processor',
    price: 159.99,
    rating: 4,
    reviews: 734,
    image: 'https://images.unsplash.com/photo-1761953881694-b98b238f87bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcHJvY2Vzc29yJTIwa2l0Y2hlbiUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NzM0OTU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 11,
    name: 'French Door Refrigerator',
    price: 1299.99,
    rating: 5,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWZyaWdlcmF0b3IlMjBraXRjaGVufGVufDF8fHx8MTc3MzM5MzUxMXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 12,
    name: '4-Slice Digital Toaster',
    price: 79.99,
    rating: 4,
    reviews: 623,
    image: 'https://images.unsplash.com/photo-1738898101611-2a9a3d4c75b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2FzdGVyJTIwa2l0Y2hlbiUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NzM0OTU4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

const reviews = [
  {
    name: 'Sarah Johnson',
    avatar: 'SJ',
    rating: 5,
    review: 'Absolutely love my new coffee maker! The quality is outstanding and it makes the perfect espresso every time. Customer service was also excellent.',
    date: 'March 10, 2026'
  },
  {
    name: 'Michael Chen',
    avatar: 'MC',
    rating: 5,
    review: 'Best vacuum cleaner I\'ve ever owned. It\'s quiet, powerful, and the smart features work flawlessly. Highly recommend!',
    date: 'March 8, 2026'
  },
  {
    name: 'Emily Davis',
    avatar: 'ED',
    rating: 4,
    review: 'Great selection of products and competitive prices. Delivery was fast and everything arrived in perfect condition.',
    date: 'March 5, 2026'
  },
];

export default function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Banner */}
      <HeroBanner
        image="https://images.unsplash.com/photo-1771862860814-ce0ea524c583?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBraXRjaGVuJTIwYXBwbGlhbmNlcyUyMGludGVyaW9yfGVufDF8fHx8MTc3MzQ5NjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
        title="Upgrade Your Home with Smart Appliances"
        subtitle="Modern technology for a comfortable lifestyle"
        ctaText="Shop Now"
      />

      {/* Features */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
                <p className="text-sm text-gray-600">Free shipping over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Secure Payment</h3>
                <p className="text-sm text-gray-600">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Easy Returns</h3>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Best Prices</h3>
                <p className="text-sm text-gray-600">Price match guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600 text-lg">
              Browse our wide range of home appliances and products
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <CategoryImageCard
                key={index}
                name={category.name}
                itemCount={category.itemCount}
                image={category.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                Featured Products
              </h2>
              <p className="text-gray-600 text-lg">
                Handpicked selections just for you
              </p>
            </div>
            <button className="text-[#2563EB] hover:text-blue-700 font-semibold flex items-center gap-2 transition-colors">
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                rating={product.rating}
                reviews={product.reviews}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Flash Sale Banner */}
          <div className="bg-gradient-to-r from-[#F97316] to-orange-600 rounded-3xl p-8 md:p-12 mb-12 text-white shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-6 h-6" />
                  <span className="font-semibold text-lg">FLASH SALE</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-2">
                  Up to 40% Off Today!
                </h2>
                <p className="text-orange-100 text-lg">
                  Limited time offer on selected items
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="bg-white/20 backdrop-blur rounded-2xl px-6 py-4 mb-2">
                    <span className="text-4xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
                  </div>
                  <span className="text-sm text-orange-100 font-medium">Hours</span>
                </div>
                <span className="text-4xl font-bold">:</span>
                <div className="text-center">
                  <div className="bg-white/20 backdrop-blur rounded-2xl px-6 py-4 mb-2">
                    <span className="text-4xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  </div>
                  <span className="text-sm text-orange-100 font-medium">Minutes</span>
                </div>
                <span className="text-4xl font-bold">:</span>
                <div className="text-center">
                  <div className="bg-white/20 backdrop-blur rounded-2xl px-6 py-4 mb-2">
                    <span className="text-4xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  </div>
                  <span className="text-sm text-orange-100 font-medium">Seconds</span>
                </div>
              </div>
            </div>
          </div>

          {/* Flash Sale Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSaleProducts.map(product => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                rating={product.rating}
                reviews={product.reviews}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                Best Sellers
              </h2>
              <p className="text-gray-600 text-lg">
                Most popular products this month
              </p>
            </div>
            <button className="text-[#2563EB] hover:text-blue-700 font-semibold flex items-center gap-2 transition-colors">
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map(product => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                rating={product.rating}
                reviews={product.reviews}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 text-lg">
              Real reviews from real customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard
                key={index}
                name={review.name}
                avatar={review.avatar}
                rating={review.rating}
                review={review.review}
                date={review.date}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay in the Loop
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Subscribe to get special offers, free giveaways, and exclusive deals delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-transparent transition-all"
              />
              <button className="bg-white hover:bg-gray-100 text-gray-900 px-10 py-4 rounded-full font-semibold transition-all duration-300 whitespace-nowrap hover:scale-105 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}