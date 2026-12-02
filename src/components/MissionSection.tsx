import { HeartHandshake, Leaf, PackageCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: Leaf,
    title: '100% Natural & Ethically Sourced',
    desc: 'Single-ingredient chews, grain-free treats, and durable hemp or cotton toys free from harsh chemicals and fillers.',
  },
  {
    icon: PackageCheck,
    title: 'Compostable & Biodegradable Packaging',
    desc: 'From kraft pouches to biodegradable postage bags and paper labels, we keep single-use plastic out of your doorstep delivery.',
  },
  {
    icon: HeartHandshake,
    title: 'Independent Kent Boutique',
    desc: 'Every order is packed with care in Faversham, with custom embroidery and 7-day local Click & Collect available.',
  },
];

export function MissionSection() {
  return (
    <section id="mission" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E6DBC6] aspect-[4/3]">
            <img
              src="./images/mission-eco.jpg"
              alt="Natural dog treats, hemp rope toys, and compostable kraft packaging on linen"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/92 backdrop-blur-md rounded-2xl p-4 border border-[#E6DBC6]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B86B43]">
                Our Promise
              </p>
              <p className="text-sm font-medium text-[#222B24] mt-0.5">
                Recyclable, biodegradable &amp; compostable packaging on every order where possible.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B86B43] mb-2">
            Our Mission
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24] leading-tight mb-4">
            Happy dogs, healthier planet, zero compromise.
          </h2>
          <p className="text-base text-[#6E6552] leading-relaxed mb-8">
            At Pawsitive Finds, we are dedicated to enhancing the environment and the lives of pets
            and their owners. We curate high-quality, natural, sustainable, and durable dog essentials
            that bring joy to muddy walks and cosy evenings alike.
          </p>

          <div className="space-y-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#F3EBDE] border border-[#E6DBC6] flex items-center justify-center shrink-0 text-[#222B24]">
                    <Icon className="w-5 h-5 text-[#B86B43]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#222B24]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#6E6552] leading-relaxed mt-0.5">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
