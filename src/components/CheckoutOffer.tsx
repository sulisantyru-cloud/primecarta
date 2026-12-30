import React, { useState } from 'react';
import { ArrowRight, Lock, Pencil } from 'lucide-react';
import {
  COMPANY_INFO,
  DELIVERY_OPTIONS,
  DeliveryMethodId,
  formatBRL,
  resolveCheckoutUrl,
} from '../config/offerConfig';

export interface DeliveryDestinationData {
  useRegisteredData: boolean;
  email: string;
  cep: string;
  street: string;
  number: string;
  cityState: string;
}

interface CheckoutOfferProps {
  selectedMethod: DeliveryMethodId;
  onSelectMethod: (method: DeliveryMethodId) => void;
  onRequestCheckout: (destination: DeliveryDestinationData) => void;
  onSkipOffer: () => void;
}

function formatCep(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export const CheckoutOffer: React.FC<CheckoutOfferProps> = ({
  selectedMethod,
  onRequestCheckout,
  onSkipOffer,
}) => {
  const option = DELIVERY_OPTIONS[selectedMethod];
  const checkoutUrl = resolveCheckoutUrl(selectedMethod);

  const [useRegisteredData, setUseRegisteredData] = useState(true);
  const [email, setEmail] = useState('');
  const [cep, setCep] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [cityState, setCityState] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!useRegisteredData) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        setFormError('Informe um endereço de e-mail válido.');
        return;
      }

      if (selectedMethod === 'correios') {
        const cepDigits = cep.replace(/\D/g, '');
        if (cepDigits.length !== 8) {
          setFormError('Informe um CEP válido com 8 dígitos.');
          return;
        }
        if (street.trim().length < 3 || number.trim().length < 1 || cityState.trim().length < 3) {
          setFormError('Preencha logradouro, número e cidade/UF para o envio.');
          return;
        }
      }
    }

    onRequestCheckout({
      useRegisteredData,
      email: useRegisteredData ? COMPANY_INFO.registeredEmailMask : email.trim(),
      cep: cep.trim(),
      street: street.trim(),
      number: number.trim(),
      cityState: cityState.trim(),
    });
  };

  return (
    <section id="finalizar-solicitacao" className="bg-white pt-4 pb-14 sm:pt-6 sm:pb-16">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-gradient-to-b from-[#FFF5FA] to-white p-6 sm:p-8 border border-pink-200/80 shadow-[0_20px_50px_-24px_rgba(236,72,153,0.2)]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Concise Offer Summary */}
            <div className="flex-1">
              <p className="text-xs font-medium text-pink-700">Taxa adicional · Pagamento único</p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                FINALIZE SUA SOLICITAÇÃO
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">{option.title}:</span>{' '}
                {selectedMethod === 'email'
                  ? 'Emissão da Carta de Quitação com protocolo + envio digital em PDF.'
                  : `Emissão e impressão oficial (${formatBRL(option.emissionFee)}) + postagem registrada via Correios (${formatBRL(option.shippingFee)}).`}
              </p>

              {/* Toggleable Delivery Destination */}
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                <span>
                  Destino:{' '}
                  <strong className="font-medium text-slate-700">
                    {useRegisteredData
                      ? selectedMethod === 'email'
                        ? COMPANY_INFO.registeredEmailMask
                        : 'Endereço cadastrado'
                      : 'Personalizado'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUseRegisteredData((prev) => !prev);
                    setFormError(null);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-pink-600 hover:text-pink-700 underline underline-offset-4 cursor-pointer"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>{useRegisteredData ? 'Alterar destino' : 'Usar dados cadastrados'}</span>
                </button>
              </div>
            </div>

            {/* Right: Price & Vibrant Pink Primary CTA */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0 border-t border-pink-100 pt-5 lg:border-t-0 lg:pt-0 lg:min-w-[330px]">
              <div className="flex items-baseline justify-between sm:block lg:text-right">
                <p className="text-xs text-slate-500">Valor total</p>
                <p className="font-display text-3xl font-bold tracking-tight text-pink-600 tabular-nums">
                  {formatBRL(option.totalPrice)}
                </p>
              </div>

              {useRegisteredData ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#DB2777] px-6 py-3.5 font-display text-sm sm:text-base font-bold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(236,72,153,0.6)] transition-all duration-150 hover:from-[#DB2777] hover:to-[#BE185D] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <span>SOLICITAR MINHA CARTA DE QUITAÇÃO</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="submit"
                  className="flex w-full min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#DB2777] px-6 py-3.5 font-display text-sm sm:text-base font-bold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(236,72,153,0.6)] transition-all duration-150 hover:from-[#DB2777] hover:to-[#BE185D] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <span>SOLICITAR MINHA CARTA DE QUITAÇÃO</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Expandable Custom Destination Inputs */}
          {!useRegisteredData && (
            <div className="mt-5 border-t border-pink-100 pt-5 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
                <div className={selectedMethod === 'email' ? 'sm:col-span-6' : 'sm:col-span-3'}>
                  <label htmlFor="delivery-email" className="block text-xs font-medium text-slate-700">
                    {selectedMethod === 'email'
                      ? 'E-mail para recebimento do PDF'
                      : 'E-mail para código de rastreamento'}
                  </label>
                  <input
                    id="delivery-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="seuemail@exemplo.com.br"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>

                {selectedMethod === 'correios' && (
                  <>
                    <div className="sm:col-span-3">
                      <label htmlFor="delivery-cep" className="block text-xs font-medium text-slate-700">
                        CEP
                      </label>
                      <input
                        id="delivery-cep"
                        type="text"
                        inputMode="numeric"
                        value={cep}
                        onChange={(e) => {
                          setCep(formatCep(e.target.value));
                          if (formError) setFormError(null);
                        }}
                        placeholder="00000-000"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 tabular-nums focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label htmlFor="delivery-street" className="block text-xs font-medium text-slate-700">
                        Logradouro
                      </label>
                      <input
                        id="delivery-street"
                        type="text"
                        value={street}
                        onChange={(e) => {
                          setStreet(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="Rua / Avenida"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="delivery-number" className="block text-xs font-medium text-slate-700">
                        Número
                      </label>
                      <input
                        id="delivery-number"
                        type="text"
                        value={number}
                        onChange={(e) => {
                          setNumber(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="120"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="delivery-city" className="block text-xs font-medium text-slate-700">
                        Cidade - UF
                      </label>
                      <input
                        id="delivery-city"
                        type="text"
                        value={cityState}
                        onChange={(e) => {
                          setCityState(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="São Paulo - SP"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                      />
                    </div>
                  </>
                )}
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-pink-700">
                  {formError}
                </p>
              )}
            </div>
          )}

          {/* Bottom Security & Compliance Line */}
          <div className="mt-5 flex flex-col gap-3 border-t border-pink-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>
                Conexão segura · Serviço opcional que não altera a validade do pagamento principal.
              </span>
            </p>
            <button
              type="button"
              onClick={onSkipOffer}
              className="text-left sm:text-right font-medium text-slate-500 hover:text-pink-700 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Não preciso agora
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
