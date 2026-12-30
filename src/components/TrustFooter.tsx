import React from 'react';
import { Lock } from 'lucide-react';
import { COMPANY_INFO } from '../config/offerConfig';

interface TrustFooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenSupport: () => void;
}

export const TrustFooter: React.FC<TrustFooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenSupport,
}) => {
  return (
    <footer className="bg-[#FDFBFC] border-t border-pink-100/90 py-7">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-medium text-slate-800">
              {COMPANY_INFO.legalName} · CNPJ {COMPANY_INFO.cnpj}
            </p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Conexão segura SSL
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{COMPANY_INFO.supportPhone}</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.supportEmail}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 shrink-0">
            <button
              type="button"
              onClick={onOpenSupport}
              className="hover:text-pink-700 transition-colors cursor-pointer"
            >
              Atendimento
            </button>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-pink-700 transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-pink-700 transition-colors cursor-pointer"
            >
              Termos e Condições
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
