import { useState } from 'react';
import { Building2, MapPin, MessageCircle } from 'lucide-react';
import { brokerProfile, getWhatsAppUrl } from '../data/profile';
import { handleSmoothAnchorClick } from '../utils/smoothScroll';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative bg-gradient-to-b from-[#F5EFE6]/70 via-[#FCFBF9]/40 to-transparent py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DFCBB8] bg-white/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#6D4C41]">
            <MapPin className="h-3.5 w-3.5 text-[#8C6A4F]" />
            <span>
              {brokerProfile.role} em {brokerProfile.city}
            </span>
          </div>

          <h1 className="text-4xl font-semibold leading-tight text-[#3E2723] sm:text-5xl md:text-6xl">
            {brokerProfile.name}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-[#DFCBB8] bg-gradient-to-r from-[#F5EFE6] to-white px-4 py-2 text-sm font-medium text-[#3E2723] shadow-xs">
            <Building2 className="h-4 w-4 text-[#5D4037]" />
            <span>
              Corretora na <strong className="font-semibold">{brokerProfile.agency}</strong>
            </span>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6D4C41] sm:text-lg">
            {brokerProfile.headline}
          </p>

          <p className="mt-3 text-xs font-medium uppercase tracking-widest text-[#8C6A4F]">
            {brokerProfile.creci} | {brokerProfile.agency}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#6D4C41] to-[#3E2723] px-7 py-3.5 text-sm font-medium text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>

            <a
              href="#sobre"
              onClick={handleSmoothAnchorClick}
              className="rounded-full border border-[#C9B39E] bg-white/80 px-7 py-3.5 text-sm font-medium text-[#5D4037] transition-colors hover:bg-[#F5EFE6]"
            >
              Conhecer trabalho
            </a>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#5D4037]/25 via-[#D7C0A8]/30 to-white blur-sm" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#E5D5C5] bg-gradient-to-b from-[#EFE5D8] to-[#DFCBB8] shadow-xl">
              {!imageError ? (
                <img
                  src={brokerProfile.coverImage}
                  alt={`${brokerProfile.name} - ${brokerProfile.agency}`}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center text-[#5D4037]">
                  <span className="font-serif text-3xl font-semibold">HMP</span>
                  <span className="mt-2 text-xs text-[#795548]">
                    Adicione a foto em public/heloisa-capa.jpg
                  </span>
                </div>
              )}

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 bg-[#3E2723]/85 px-4 py-2.5 text-center backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE5D8]/85">
                  Corretora Oficial
                </p>
                <p className="font-serif text-lg font-semibold text-white">
                  {brokerProfile.agency}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}