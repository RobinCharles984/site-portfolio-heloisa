import { brokerProfile, getWhatsAppUrl } from '../data/profile';
import { handleSmoothAnchorClick } from '../utils/smoothScroll';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8DDD1]/80 bg-[#FCFBF9]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a
          href="#inicio"
          onClick={handleSmoothAnchorClick}
          className="flex flex-col leading-tight"
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-[#3E2723]">
            {brokerProfile.name}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6A4F]">
            {brokerProfile.agency}
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#6D4C41] md:flex">
          <a
            href="#sobre"
            onClick={handleSmoothAnchorClick}
            className="transition-colors hover:text-[#3E2723]"
          >
            Sobre
          </a>
          <a
            href="#atuacao"
            onClick={handleSmoothAnchorClick}
            className="transition-colors hover:text-[#3E2723]"
          >
            Atuação
          </a>
          <a
            href="#contato"
            onClick={handleSmoothAnchorClick}
            className="transition-colors hover:text-[#3E2723]"
          >
            Contato
          </a>
        </nav>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gradient-to-r from-[#5D4037] to-[#3E2723] px-5 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}