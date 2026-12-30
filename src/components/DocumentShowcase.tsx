import React from 'react';
import { Check, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../config/offerConfig';

export const DocumentShowcase: React.FC = () => {
  return (
    <section id="apresentacao-oferta" className="bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#FFF5FA] border border-pink-100 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
          {/* Compact Realistic Official Document + Seal + Envelope + Email Icon */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[360px] pt-3 pb-5">
              {/* Floating Email Icon */}
              <div
                aria-hidden="true"
                className="animate-gentle-float absolute -top-1 right-0 z-30 flex items-center gap-2 rounded-xl bg-white/95 px-2.5 py-2 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18)] border border-pink-100"
              >
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                  <Mail className="h-4 w-4" />
                  <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white">
                    <Check className="h-2 w-2 stroke-[3]" />
                  </span>
                </div>
                <span className="font-display text-[11px] font-semibold text-slate-800 pr-0.5">
                  PDF / Correios
                </span>
              </div>

              {/* Official Certificate Sheet */}
              <div className="relative z-20 mx-auto w-[88%] rounded-2xl bg-white border border-slate-200/90 shadow-[0_16px_40px_-18px_rgba(15,23,42,0.2)] overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#EC4899] via-[#DB2777] to-pink-400" />
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="font-display text-[11px] font-bold text-slate-800">
                      Documento <span className="text-pink-600">Oficial</span>
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 tabular-nums">
                      #{COMPANY_INFO.protocolCode}
                    </span>
                  </div>

                  <div className="mt-3 text-center">
                    <p className="text-[9px] font-medium tracking-[0.12em] text-pink-600 uppercase">
                      Modelo ilustrativo
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      CARTA DE QUITAÇÃO
                    </p>
                  </div>

                  <div aria-hidden="true" className="mt-3 space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-slate-100" />
                    <div className="h-1.5 w-10/12 rounded-full bg-slate-100" />
                    <div className="h-1.5 w-3/4 rounded-full bg-slate-100" />
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <div className="h-4 w-20 border-b border-slate-300" />
                      <p className="mt-1 text-[9px] text-slate-400">Emissão formal</p>
                    </div>

                    {/* Embossed Visual Authenticity Seal */}
                    <svg
                      viewBox="0 0 88 88"
                      className="h-14 w-14 shrink-0 drop-shadow-[0_4px_10px_rgba(5,150,105,0.2)]"
                      role="img"
                      aria-label="Selo visual de autenticidade"
                    >
                      <defs>
                        <linearGradient id="sealOuterCompact" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#10B981" />
                          <stop offset="100%" stopColor="#047857" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M44 4 L49.6 9.6 L57.5 7.4 L60.6 14.8 L68.8 15.6 L69 23.6 L76.4 27.2 L73.6 34.8 L79.4 40.8 L74 47 L77.2 54.4 L69.8 58.2 L70.2 66.2 L62 67.4 L59.4 75 L51.4 73.2 L46.2 79.4 L39.2 75 L31.6 78.6 L27 71.8 L18.8 72.2 L17.2 64.2 L9.6 61.6 L11.2 53.6 L5 48.2 L9.6 41.4 L6 33.8 L13 29.2 L12.6 21 L20.6 19.2 L23.2 11.4 L31.2 12.8 L36.6 6.4 Z"
                        fill="url(#sealOuterCompact)"
                      />
                      <circle cx="44" cy="42" r="26" fill="#ECFDF5" />
                      <path
                        d="M35.5 42.2 L41.2 47.8 L53 35.8"
                        fill="none"
                        stroke="#047857"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x="44"
                        y="57.5"
                        textAnchor="middle"
                        fill="#065F46"
                        fontSize="5.4"
                        fontWeight="700"
                        letterSpacing="0.7"
                      >
                        AUTENTICADO
                      </text>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Envelope Pocket */}
              <div
                aria-hidden="true"
                className="relative z-20 -mt-9 mx-auto w-[96%] overflow-hidden rounded-2xl border border-pink-200/80 bg-gradient-to-b from-white/95 to-[#FFF0F7] shadow-[0_14px_30px_-16px_rgba(219,39,119,0.2)]"
              >
                <svg
                  viewBox="0 0 400 84"
                  className="block h-20 w-full"
                  preserveAspectRatio="none"
                >
                  <path d="M0 0 L200 48 L400 0 L400 84 L0 84 Z" fill="#FFFFFF" fillOpacity="0.94" />
                  <path d="M0 84 L172 36 L200 48 L228 36 L400 84 Z" fill="#FCE7F3" />
                  <path d="M0 0 L200 48 L400 0" fill="none" stroke="#F9A8D4" strokeWidth="1.5" />
                </svg>
                <div className="absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-pink-700">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Envelope oficial · Selo de autenticidade</span>
                </div>
              </div>
            </div>
          </div>

          {/* Concise Offer Presentation Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-pink-700">
              Comprovante formal · Serviço adicional opcional
            </p>
            <h2
              className="mt-2 font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight text-slate-900 leading-snug"
              style={{ textWrap: 'balance' }}
            >
              SUA CARTA DE QUITAÇÃO ESTÁ DISPONÍVEL PARA SOLICITAÇÃO!
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Para receber seu documento de quitação, você pode solicitar a emissão e escolher a
              modalidade de entrega que melhor atende às suas necessidades.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                Opcional · A emissão é iniciada somente após a confirmação da solicitação adicional.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
