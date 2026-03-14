import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-br from-[#2563EB] to-[#F97316] w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-xl font-bold text-white">HomeShop</span>
            </div>
            <p className="text-sm mb-6 leading-relaxed text-gray-400">
              Your trusted destination for quality home appliances and smart living solutions.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#2563EB] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#2563EB] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#2563EB] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#2563EB] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Customer Service</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Warranty</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Blog</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">123 Commerce Street, NY 10013</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">support@homeshop.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment methods */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2026 HomeShop. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">We accept:</span>
              <div className="flex gap-2">
                <div className="bg-white px-3 py-2 rounded-md text-xs font-bold text-gray-900">VISA</div>
                <div className="bg-white px-3 py-2 rounded-md text-xs font-bold text-gray-900">MC</div>
                <div className="bg-white px-3 py-2 rounded-md text-xs font-bold text-gray-900">AMEX</div>
                <div className="bg-white px-3 py-2 rounded-md text-xs font-bold text-gray-900">PayPal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}