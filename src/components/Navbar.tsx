import { CaretDown, ShoppingCart } from "@phosphor-icons/react";

export function Navbar() {
  return (
    <nav className="bg-white px-4 md:px-8 py-5 flex justify-between items-center sticky top-0 z-40 border-b border-gray-100">
      <div className="flex-1">
        <a href="/" className="font-logo text-3xl font-bold tracking-tighter text-[#111]">
          RAWBLOX
        </a>
      </div>

      <div className="hidden lg:flex items-center space-x-10 text-sm font-semibold tracking-wide">
        <a href="#" className="hover:text-gray-600 transition-colors">SHOP</a>
        <a href="#" className="flex items-center space-x-1 hover:text-gray-600 transition-colors">
          <span>COLLECTIONS</span>
          <CaretDown size={14} weight="bold" />
        </a>
        <a href="#" className="hover:text-white py-1 px-2 hover:bg-black rounded transition-colors text-[#111]">MEN</a>
        <a href="#" className="hover:text-gray-600 transition-colors">WOMEN</a>
        <a href="#" className="hover:text-gray-600 transition-colors">OUR STORY</a>
        <a href="#" className="hover:text-gray-600 transition-colors">CONTACT</a>
      </div>

      <div className="flex-1 flex justify-end">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
          <ShoppingCart size={22} weight="regular" />
          {/* <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">2</span> */}
        </button>
      </div>
    </nav>
  );
}
