import React from 'react';
import { Check, CheckCircle2, Mail, PackageCheck } from 'lucide-react';
import {
  DELIVERY_OPTIONS,
  DeliveryMethodId,
  formatBRL,
} from '../config/offerConfig';

interface DeliveryOptionsProps {
  selectedMethod: DeliveryMethodId;
  onSelectMethod: (method: DeliveryMethodId) => void;
}

export const DeliveryOptions: React.FC<DeliveryOptionsProps> = ({
  selectedMethod,
  onSelectMethod,
}) => {
  const options = [
    {
      ...DELIVERY_OPTIONS.email,
      shortBullets: [
        'Entrega digital em PDF',
        'Envio para o endereço de e-mail informado',
        'Acesso imediato após emissão (até 40 minutos)',
      ],
    },
    {
      ...DELIVERY_OPTIONS.correios,
      shortBullets: [
        'Recebimento de documento impresso',
        'Envio para o endereço cadastrado com rastreio',
        `Prazo de 5 a 7 dias úteis · Postagem ${formatBRL(DELIVERY_OPTIONS.correios.shippingFee)} inclusa`,
      ],
    },
  ];

  return (
    <section id="opcoes-recebimento" className="bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Escolha como deseja receber
          </h2>
          <span className="text-xs text-slate-500">Selecione uma modalidade abaixo</span>
        </div>

        <div
          role="radiogroup"
          aria-label="Opções de recebimento da Carta de Quitação"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {options.map((option) => {
            const isSelected = selectedMethod === option.id;
            const isEmail = option.id === 'email';

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectMethod(option.id)}
                className={`group flex flex-col justify-between rounded-2xl p-5 sm:p-6 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'bg-[#FFF5FA] border-2 border-pink-500 shadow-[0_14px_36px_-18px_rgba(236,72,153,0.32)]'
                    : 'bg-white border border-slate-200 hover:border-pink-300 hover:bg-[#FFF9FC]'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#EC4899] to-[#DB2777] text-white'
                            : 'bg-pink-50 text-pink-600 group-hover:bg-pink-100'
                        }`}
                      >
                        {isEmail ? (
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <PackageCheck className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-pink-600">
                          {option.optionLabel}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-tight">
                          {option.title.toUpperCase()}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                        {formatBRL(option.totalPrice)}
                      </p>
                      <p
                        className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
                          isSelected ? 'text-emerald-700' : 'text-pink-600'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span>Selecionada</span>
                          </>
                        ) : (
                          <span>Selecionar</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-pink-100/80 pt-4">
                    {option.shortBullets.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <Check
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-emerald-600' : 'text-pink-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pink Selection Action Bar */}
                <div
                  className={`mt-5 flex w-full items-center justify-center rounded-xl py-2.5 text-xs font-semibold transition-all duration-150 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#EC4899] to-[#DB2777] text-white shadow-[0_8px_20px_-8px_rgba(236,72,153,0.55)]'
                      : 'bg-pink-50 text-pink-700 group-hover:bg-pink-100'
                  }`}
                >
                  {isSelected ? 'Modalidade selecionada' : `Escolher ${option.title}`}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
