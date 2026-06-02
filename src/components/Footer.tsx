import { InstagramLogo, TwitterLogo, PinterestLogo, FacebookLogo, ArrowRight } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="bg-[#111] text-white pt-20 pb-8 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row flex-wrap lg:flex-nowrap gap-12 lg:gap-8 justify-between mb-20">
        
        {/* Brand & Social Column */}
        <div className="w-full lg:w-1/4 max-w-xs">
          <h2 className="font-logo text-4xl font-bold tracking-tighter mb-6">RAWBLOX</h2>
          <p className="text-neutral-400 font-medium text-sm leading-relaxed mb-8">
            More than just a brand, we're a movement. Connecting creatives, skaters, and trendsetters who define the streets.
          </p>
          <div className="flex space-x-6 text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">
              <InstagramLogo size={20} weight="regular" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <TwitterLogo size={20} weight="regular" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <PinterestLogo size={20} weight="regular" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FacebookLogo size={20} weight="regular" />
            </a>
          </div>
        </div>

        {/* Shop Column */}
        <div className="w-1/2 md:w-auto flex-1 lg:max-w-[200px]">
          <h4 className="text-sm font-bold uppercase tracking-wider mb-6 font-heading">Shop</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">New Drops</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Hoodies</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">T-Shirts</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Pants</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Accessories</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">All Products</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="w-1/2 md:w-auto flex-1 lg:max-w-[200px]">
          <h4 className="text-sm font-bold uppercase tracking-wider mb-6 font-heading">Company</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Our Story</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Sustainability</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Careers</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Press</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Contact</a></li>
          </ul>
        </div>

        {/* Help Column */}
        <div className="w-1/2 md:w-auto flex-1 lg:max-w-[200px]">
          <h4 className="text-sm font-bold uppercase tracking-wider mb-6 font-heading">Help</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">FAQ</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Shipping & Returns</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Size Guide</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Track Order</a></li>
            <li><a href="#" className="text-neutral-400 hover:text-white transition-colors text-sm font-medium">Support</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="w-full lg:w-1/3 xl:max-w-sm">
          <h4 className="text-sm font-bold uppercase tracking-wider mb-6 font-heading">Newsletter</h4>
          <p className="text-neutral-400 font-medium text-sm leading-relaxed mb-6">
            Be the first to know about new drops and exclusive offers.
          </p>
          <div className="bg-white rounded-full flex flex-row items-center justify-between p-1 pl-6">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent text-black outline-none w-full text-sm font-medium placeholder-gray-400"
            />
            <button className="bg-black text-white hover:bg-neutral-800 transition-colors w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-sm font-medium text-neutral-500">
        <p>&copy; 2025 Rawblox. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
