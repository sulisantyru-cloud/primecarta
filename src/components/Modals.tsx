import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Headphones,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DELIVERY_OPTIONS,
  DeliveryMethodId,
  formatBRL,
  resolveCheckoutUrl,
} from '../config/offerConfig';
import { DeliveryDestinationData } from './CheckoutOffer';

export type ActiveModalType =
  | null
  | 'checkout'
  | 'skip'
  | 'privacy'
  | 'terms'
  | 'support';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, subtitle, onClose, children }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-enter relative flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] border border-pink-100">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div>
            <h3
              id="modal-heading"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              {title}
            </h3>
            {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-600">
          {children}
        </div>
      </div>
    </div>
  );
};

interface ModalsProps {
  activeModal: ActiveModalType;
  onClose: () => void;
  selectedMethod: DeliveryMethodId;
  destination: DeliveryDestinationData | null;
}

export const Modals: React.FC<ModalsProps> = ({
  activeModal,
  onClose,
  selectedMethod,
  destination,
}) => {
  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportError, setSupportError] = useState<string | null>(null);
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  useEffect(() => {
    if (activeModal !== 'support') {
      setSupportError(null);
      setSupportSubmitted(false);
    }
  }, [activeModal]);

  if (!activeModal) return null;

  const option = DELIVERY_OPTIONS[selectedMethod];
  const checkoutUrl = resolveCheckoutUrl(selectedMethod);

  if (activeModal === 'checkout') {
    return (
      <ModalShell
        title="Redirecionamento para o Checkout Seguro"
        subtitle={`Protocolo #${COMPANY_INFO.protocolCode} · Serviço adicional opcional`}
        onClose={onClose}
      >
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#FFF7FA] border border-pink-100 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-500">Modalidade selecionada</span>
              <span className="font-display text-sm font-semibold text-slate-900">
                {option.title}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-500">Valor total da taxa</span>
              <span className="font-display text-base font-bold text-pink-600 tabular-nums">
                {formatBRL(option.totalPrice)}
              </span>
            </div>
            <div className="border-t border-pink-100 pt-2.5 flex items-start gap-2 text-xs text-slate-600">
              {selectedMethod === 'email' ? (
                <Mail className="mt-0.5 h-4 w-4 text-pink-600 shrink-0" aria-hidden="true" />
              ) : (
                <MapPin className="mt-0.5 h-4 w-4 text-pink-600 shrink-0" aria-hidden="true" />
              )}
              <div>
                <p className="font-medium text-slate-800">Destino informado:</p>
                {destination?.useRegisteredData || !destination ? (
                  <p>
                    {selectedMethod === 'email'
                      ? COMPANY_INFO.registeredEmailMask
                      : COMPANY_INFO.registeredAddressSummary}
                  </p>
                ) : (
                  <p>
                    {selectedMethod === 'email'
                      ? destination.email
                      : `${destination.street}, ${destination.number} — ${destination.cityState} · CEP ${destination.cep} (Rastreio: ${destination.email})`}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-500">
            <p className="flex items-center gap-1.5 font-medium text-emerald-700">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Ambiente preparado para pagamento criptografado</span>
            </p>
            <p>
              A emissão da Carta de Quitação será iniciada automaticamente somente após a
              confirmação do pagamento desta taxa adicional no checkout.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Voltar e revisar
            </button>

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-700 transition-colors"
            >
              <span>Ir para o pagamento</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (activeModal === 'skip') {
    return (
      <ModalShell
        title="Seu pagamento principal segue confirmado"
        subtitle={`Protocolo #${COMPANY_INFO.protocolCode}`}
        onClose={onClose}
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <p className="text-sm text-emerald-900">
              Nenhuma cobrança adicional foi gerada. O pagamento do seu serviço principal permanece
              concluído e perfeitamente válido.
            </p>
          </div>
          <p>
            Caso mude de ideia posteriormente, você poderá solicitar a emissão formal da Carta de
            Quitação entrando em contato com a nossa central de atendimento pelo e-mail{' '}
            <span className="font-medium text-slate-800">{COMPANY_INFO.supportEmail}</span> ou
            telefone <span className="font-medium text-slate-800 tabular-nums">{COMPANY_INFO.supportPhone}</span>.
          </p>
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-700 transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (activeModal === 'privacy') {
    return (
      <ModalShell
        title="Política de Privacidade"
        subtitle={`${COMPANY_INFO.legalName} · Atualizada conforme LGPD (Lei nº 13.709/2018)`}
        onClose={onClose}
      >
        <div className="space-y-4">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              1. Coleta e finalidade dos dados
            </h4>
            <p className="mt-1">
              Os dados informados nesta página (como endereço de e-mail ou endereço postal para
              postagem) são utilizados estritamente para processar a emissão formal e a entrega da
              Carta de Quitação solicitada de forma opcional pelo titular.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              2. Segurança e criptografia
            </h4>
            <p className="mt-1">
              Toda comunicação trafega por conexão segura HTTPS com criptografia SSL de 256 bits. Os
              dados de pagamento são processados exclusivamente em ambiente certificado pelo gateway
              financeiro parceiro.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              3. Compartilhamento limitado
            </h4>
            <p className="mt-1">
              O compartilhamento ocorre apenas quando necessário para cumprir a modalidade
              escolhida pelo cliente — por exemplo, envio do endereço à Empresa Brasileira de
              Correios e Telégrafos (Correios) para postagem da carta registrada.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              4. Direitos do titular
            </h4>
            <p className="mt-1">
              Você pode solicitar acesso, correção ou exclusão dos seus dados pessoais a qualquer
              momento através do canal oficial{' '}
              <span className="font-medium text-slate-800">{COMPANY_INFO.supportEmail}</span>.
            </p>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (activeModal === 'terms') {
    return (
      <ModalShell
        title="Termos e Condições da Solicitação Adicional"
        subtitle={`CNPJ ${COMPANY_INFO.cnpj}`}
        onClose={onClose}
      >
        <div className="space-y-4">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              1. Natureza opcional do serviço
            </h4>
            <p className="mt-1">
              A solicitação da Carta de Quitação constitui um serviço adicional e facultativo de
              emissão formal e logística de envio. A contratação desta taxa não é obrigatória e não
              condiciona a validade do pagamento do serviço principal já concluído.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              2. Início da emissão
            </h4>
            <p className="mt-1">
              O documento não é emitido previamente. A geração do protocolo individual, aplicação do
              selo visual de autenticidade e despacho ocorrem somente após a confirmação efetiva do
              pagamento da taxa adicional correspondente à modalidade escolhida.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              3. Modalidades, valores e prazos
            </h4>
            <p className="mt-1">
              <strong>Receber por E-mail ({formatBRL(DELIVERY_OPTIONS.email.totalPrice)}):</strong>{' '}
              emissão e envio em arquivo PDF no prazo estimado de até 40 minutos após confirmação.
              <br />
              <strong>
                Receber pelos Correios ({formatBRL(DELIVERY_OPTIONS.correios.totalPrice)}):
              </strong>{' '}
              inclui {formatBRL(DELIVERY_OPTIONS.correios.emissionFee)} de emissão +{' '}
              {formatBRL(DELIVERY_OPTIONS.correios.shippingFee)} de impressão e postagem registrada,
              com prazo estimado de entrega de 5 a 7 dias úteis após a postagem.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              4. Direito de arrependimento e suporte
            </h4>
            <p className="mt-1">
              Em conformidade com o Código de Defesa do Consumidor, solicitações de esclarecimento,
              correção de endereço ou cancelamento podem ser realizadas junto ao nosso canal oficial
              de atendimento.
            </p>
          </div>
        </div>
      </ModalShell>
    );
  }

  // Support Modal
  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportError(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (supportName.trim().length < 2) {
      setSupportError('Informe seu nome para registrarmos o atendimento.');
      return;
    }
    if (!emailRegex.test(supportEmail.trim())) {
      setSupportError('Informe um e-mail válido para receber nossa resposta.');
      return;
    }
    if (supportMessage.trim().length < 8) {
      setSupportError('Descreva brevemente sua dúvida para que nossa equipe possa ajudar.');
      return;
    }
    setSupportSubmitted(true);
  };

  return (
    <ModalShell
      title="Canal de Atendimento Oficial"
      subtitle={COMPANY_INFO.supportHours}
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#FFF7FA] border border-pink-100 p-3.5">
            <p className="text-xs font-medium text-slate-500">Central telefônica gratuita</p>
            <p className="mt-1 font-display text-base font-bold text-slate-900 tabular-nums">
              {COMPANY_INFO.supportPhone}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FFF7FA] border border-pink-100 p-3.5">
            <p className="text-xs font-medium text-slate-500">E-mail de suporte</p>
            <p className="mt-1 text-sm font-semibold text-pink-700 break-all">
              {COMPANY_INFO.supportEmail}
            </p>
          </div>
        </div>

        {/* Concise FAQ */}
        <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs">
          <p className="font-display text-sm font-semibold text-slate-900">Dúvidas frequentes</p>
          <div>
            <p className="font-semibold text-slate-800">
              A taxa da Carta de Quitação é obrigatória?
            </p>
            <p className="text-slate-600 mt-0.5">
              Não. Trata-se de um serviço adicional opcional para emissão formal e entrega por
              e-mail ou Correios. Seu pagamento principal já está confirmado.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Quando o documento é emitido?</p>
            <p className="text-slate-600 mt-0.5">
              A emissão tem início somente após a confirmação do pagamento da taxa adicional
              escolhida.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border-t border-slate-100 pt-4">
          {supportSubmitted ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-emerald-900">
                  Mensagem registrada com sucesso
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  Nossa equipe responderá para <span className="font-medium">{supportEmail}</span>{' '}
                  em horário comercial, referenciando o protocolo #{COMPANY_INFO.protocolCode}.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSupportSubmit} className="space-y-3">
              <p className="font-display text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Headphones className="h-4 w-4 text-pink-600" aria-hidden="true" />
                <span>Enviar mensagem à equipe</span>
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="support-name" className="block text-xs font-medium text-slate-700">
                    Seu nome
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={supportName}
                    onChange={(e) => setSupportName(e.target.value)}
                    placeholder="Nome completo"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Seu e-mail
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    placeholder="voce@exemplo.com.br"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-medium text-slate-700"
                >
                  Como podemos ajudar?
                </label>
                <textarea
                  id="support-message"
                  rows={3}
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  placeholder="Escreva sua dúvida sobre a Carta de Quitação ou prazos de entrega..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                />
              </div>
              {supportError && (
                <p role="alert" className="text-xs font-medium text-pink-700">
                  {supportError}
                </p>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-700 transition-colors cursor-pointer"
                >
                  Enviar mensagem
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
