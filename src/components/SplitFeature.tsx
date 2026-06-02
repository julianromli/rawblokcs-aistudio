import { ArrowRight, Globe } from "@phosphor-icons/react";

export function SplitFeature() {
  return (
    <section className="bg-gray-50 mb-16">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-20 flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col justify-center py-8 lg:pr-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6 font-heading text-[#111] leading-[1.05]">
            SHIP YOUR WEBSITE<br />QUICKLY WITH<br />FRAMEBLOX
          </h2>
          <p className="text-gray-600 font-medium text-lg max-w-md mb-10 leading-relaxed">
            Use prebuilt templates and components for a professional, stunning look. Save time and focus on content with our user-friendly, customizable design solutions.
          </p>
          <button className="bg-[#111] text-white hover:bg-black transition-colors rounded-full py-3.5 px-6 flex items-center justify-between space-x-6 text-sm font-semibold group w-max">
            <span>Explore templates</span>
            <ArrowRight size={18} weight="bold" className="transform group-hover:translate-x-1 transition-transform text-neutral-300" />
          </button>
        </div>

        {/* Center Image */}
        <div className="flex-1 min-h-[400px] lg:min-h-[500px] rounded-[32px] overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200" 
            alt="Model in orange hoodie"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Right Card */}
        <div className="flex-1 bg-[#111] rounded-[32px] text-white p-10 md:p-14 flex flex-col justify-end min-h-[400px] lg:min-h-[500px]">
          <Globe size={40} weight="light" className="text-white mb-8" />
          <h3 className="text-3xl lg:text-4xl font-bold uppercase tracking-tight mb-4 font-heading leading-snug">
            BUILT BY THE STREETS,<br />MADE FOR YOU
          </h3>
          <p className="text-neutral-400 font-medium text-lg leading-relaxed">
            Rawblox is more than fashion—it's a way of life. Join the movement.
          </p>
        </div>

      </div>
    </section>
  );
}
