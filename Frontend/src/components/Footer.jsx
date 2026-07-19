import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-[#f3f4f6] pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Address Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 bg-gray-300 flex-shrink-0" />
              <span className="font-bold text-sm tracking-wider text-black">
                SLB ANUGERAH KARANGANYAR
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Providing high quality and comfortable school uniforms for SLB Anugerah Karanganyar students.
            </p>
            <address className="not-italic text-sm text-gray-500 space-y-1">
              <p>Karanganyar, Surakarta</p>
              <p>Jawa Tengah, Indonesia</p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-black mb-6 uppercase tracking-wider text-xs">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-gray-600 hover:text-black transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-gray-600 hover:text-black transition-colors">Products</Link>
              </li>
              <li>
                <Link href="/cart" className="text-sm text-gray-600 hover:text-black transition-colors">Cart</Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-600 hover:text-black transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-black mb-6 uppercase tracking-wider text-xs">Social</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Instagram</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Facebook</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Twitter</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-black mb-6 uppercase tracking-wider text-xs">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">Returns Policy</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} SLB Anugerah Karanganyar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
