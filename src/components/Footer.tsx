import { brokerProfile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#E8DDD1] bg-[#F7F1E9]/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-center text-xs text-[#795548] sm:flex-row">
        <p>
          {brokerProfile.name} | {brokerProfile.role} na {brokerProfile.agency} ({brokerProfile.creci})
        </p>
        <p>{brokerProfile.city}</p>
      </div>
    </footer>
  );
}