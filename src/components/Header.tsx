import React from 'react';

interface HeaderProps {
  onOpenSupport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSupport }) => {
  return (
    <header className="sticky top-0 z-40 h-14 bg-white/95 backdrop-blur-sm border-b border-pink-100">
      <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#confirmacao"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded-md"
        >
          Central de <span className="text-pink-600">Quitação</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#apresentacao-oferta"
            className="hover:text-pink-600 transition-colors whitespace-nowrap shrink-0"
          >
            Documento
          </a>
          <a
            href="#opcoes-recebimento"
            className="hover:text-pink-600 transition-colors whitespace-nowrap shrink-0"
          >
            Recebimento
          </a>
          <button
            type="button"
            onClick={onOpenSupport}
            className="hover:text-pink-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Atendimento
          </button>
        </nav>

        <a
          href="#finalizar-solicitacao"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#EC4899] to-[#DB2777] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(236,72,153,0.6)] transition-all duration-150 hover:from-[#DB2777] hover:to-[#BE185D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
        >
          Solicitar Carta
        </a>
      </div>
    </header>
  );
};
