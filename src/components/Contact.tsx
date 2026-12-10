import { Mail, MessageCircle, Phone } from 'lucide-react';
import { brokerProfile, getWhatsAppUrl } from '../data/profile';

export function Contact() {
  const telHref = `tel:+${brokerProfile.whatsappNumber}`;

  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl border border-[#DFCBB8] bg-gradient-to-br from-white via-[#F9F3EC] to-[#EFE3D5] p-8 shadow-lg sm:p-12">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6A4F]">
                Contato Direto
              </span>
              <h2 className="mt-2 text-3xl font-semibold text-[#3E2723] sm:text-4xl">
                Vamos conversar sobre o seu imóvel?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6D4C41] sm:text-base">
                Entre em contato por e-mail, telefone ou inicie uma conversa direta pelo WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${brokerProfile.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E6D8CA] bg-white/80 px-4 py-3.5 text-sm text-[#3E2723] transition-colors hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2E7DC] text-[#5D4037]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all font-medium">{brokerProfile.email}</span>
                </a>

                <a
                  href={telHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E6D8CA] bg-white/80 px-4 py-3.5 text-sm text-[#3E2723] transition-colors hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2E7DC] text-[#5D4037]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-medium">{brokerProfile.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start justify-center rounded-2xl bg-gradient-to-br from-[#5D4037] to-[#3E2723] p-7 text-white shadow-md md:col-span-5">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#EFE5D8]">
                {brokerProfile.agency}
            </span>
            <p className="mt-3 font-serif text-2xl font-semibold">
                Atendimento rápido pelo WhatsApp
            </p>
            <p className="mt-2 text-sm text-[#EFE5D8]/85">
                Clique abaixo para abrir o chat diretamente com {brokerProfile.name.split(' ')[0]}.
            </p>

            <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#3E2723] shadow transition-transform hover:-translate-y-0.5"
            >
                <MessageCircle className="h-4 w-4 text-[#5D4037]" />
                Iniciar conversa
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}