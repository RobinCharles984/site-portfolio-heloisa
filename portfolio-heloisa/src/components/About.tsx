import { Home, KeyRound, MapPin, ShieldCheck } from 'lucide-react';
import { brokerProfile, highlightCards, type HighlightCard } from '../data/profile';

const iconMap: Record<HighlightCard['icon'], typeof Home> = {
  home: Home,
  map: MapPin,
  shield: ShieldCheck,
  key: KeyRound,
};

export function About() {
  return (
    <section id="sobre" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6A4F]">
            Apresentação
          </span>
          <h2 className="mt-2 text-3xl font-semibold text-[#3E2723] sm:text-4xl">
            {brokerProfile.aboutTitle}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#6D4C41]">
            {brokerProfile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div id="atuacao" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlightCards.map((card) => {
            const Icon = iconMap[card.icon];

            if (card.featured) {
              return (
                <article
                  key={card.id}
                  className="flex flex-col rounded-2xl bg-gradient-to-br from-[#5D4037] to-[#3E2723] p-6 text-white shadow-lg transition-transform hover:-translate-y-1"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#F5EFE6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#EFE5D8]/90">
                    {card.description}
                  </p>
                </article>
              );
            }

            return (
              <article
                key={card.id}
                className="flex flex-col rounded-2xl border border-[#E6D8CA] bg-gradient-to-b from-white to-[#F9F4EE] p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2E7DC] text-[#5D4037]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#3E2723]">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6D4C41]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}