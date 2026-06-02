import { FacebookLogo, InstagramLogo, PinterestLogo, TwitterLogo } from "@phosphor-icons/react";

export function Topbar() {
  return (
    <div className="bg-[#111] text-neutral-300 py-2.5 px-4 md:px-8 text-xs font-medium tracking-wide flex justify-between items-center z-50 relative">
      <div className="flex items-center space-x-5">
        <a href="#" className="hover:text-white transition-colors">
          <InstagramLogo size={16} weight="regular" />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <TwitterLogo size={16} weight="regular" />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <PinterestLogo size={16} weight="regular" />
        </a>
        <a href="#" className="hover:text-white transition-colors">
          <FacebookLogo size={16} weight="regular" />
        </a>
      </div>
      <div className="hidden md:flex items-center space-x-6">
        <a href="#" className="hover:text-white transition-colors">Contact</a>
        <a href="#" className="hover:text-white transition-colors">FAQ</a>
        <a href="#" className="hover:text-white transition-colors">Documentation</a>
        <a href="#" className="hover:text-white transition-colors">Support</a>
      </div>
    </div>
  );
}
