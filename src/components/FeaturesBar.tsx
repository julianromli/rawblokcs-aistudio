import { Star, ShieldCheck, Truck, ClockCounterClockwise } from "@phosphor-icons/react";

export function FeaturesBar() {
  const features = [
    {
      icon: <Star size={32} weight="light" className="text-[#111]" />,
      title: "PREMIUM QUALITY",
      description: "Top-tier fabrics built to last."
    },
    {
      icon: <ShieldCheck size={32} weight="light" className="text-[#111]" />,
      title: "SECURE PAYMENT",
      description: "Safe & encrypted checkout."
    },
    {
      icon: <Truck size={32} weight="light" className="text-[#111]" />,
      title: "FAST SHIPPING",
      description: "Quick delivery, no long waits."
    },
    {
      icon: <ClockCounterClockwise size={32} weight="light" className="text-[#111]" />,
      title: "EASY RETURNS",
      description: "Hassle-free returns within 30 days."
    }
  ];

  return (
    <section className="px-4 md:px-8 py-16 md:py-24 border-t border-gray-100 max-w-screen-2xl mx-auto flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 w-full max-w-6xl">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center lg:items-start lg:flex-row text-center lg:text-left space-y-4 lg:space-y-0 lg:space-x-5">
            <div className="flex-shrink-0">
              {feature.icon}
            </div>
            <div>
              <h4 className="text-[#111] font-bold uppercase tracking-wide text-sm mb-1 font-heading">
                {feature.title}
              </h4>
              <p className="text-gray-500 text-sm font-medium">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
