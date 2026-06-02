import { ArrowRight } from "@phosphor-icons/react";

const products = [
  {
    id: 1,
    title: "SHADOW DRIP",
    description: "A sleek, minimalistic hoodie with dark tones and subtle reflective accents for an effortless street vibe.",
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&q=80&w=800",
    isNew: true
  },
  {
    id: 2,
    title: "URBAN PHANTOM",
    description: "Urban Phantom - A bold, oversized hoodie with edgy graphics and a stealthy aesthetic inspired by city nights.",
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800",
    isNew: true
  },
  {
    id: 3,
    title: "NEON REBELLION",
    description: "A statement piece with vibrant neon details and rebellious street art influences for a standout look.",
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800", // Using similar dark aesthetic
    isNew: true
  }
];

export function NewDrops() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24 max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 font-heading text-[#111]">
            New Drops
          </h2>
          <p className="text-gray-600 font-medium text-lg max-w-lg">
            Stand out with our latest collection—bold designs, premium fabrics, and street-ready fits. Once they're gone, they're gone. Don't miss out!
          </p>
        </div>
        <button className="mt-6 md:mt-0 px-6 py-3 border border-gray-300 rounded-full flex items-center space-x-3 hover:bg-gray-50 transition-colors text-sm font-semibold group">
          <span>View all drops</span>
          <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="relative bg-gray-100 rounded-[28px] overflow-hidden aspect-[4/5] mb-6">
              {product.isNew && (
                <div className="absolute top-4 left-4 z-10 bg-[#111] text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wide">
                  NEW
                </div>
              )}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2 font-heading text-[#111]">
                {product.title}
              </h3>
              <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4 line-clamp-2 pr-4">
                {product.description}
              </p>
              <div className="flex items-center space-x-3">
                <span className="text-xl font-bold font-heading text-[#111]">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through font-medium">${product.originalPrice}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
