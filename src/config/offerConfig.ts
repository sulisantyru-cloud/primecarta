export type DeliveryMethodId = 'email' | 'correios';

export interface DeliveryOption {
  id: DeliveryMethodId;
  optionLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  emissionFee: number;
  shippingFee: number;
  totalPrice: number;
  estimatedTime: string;
  deliveryChannel: string;
  highlights: string[];
  includedItems: string[];
  /**
   * Substitua pelas URLs finais do seu gateway de checkout quando disponíveis.
   * Também é possível sobrescrever via query string:
   * ?checkout_email=https://...&checkout_correios=https://...
   */
  defaultCheckoutUrl: string;
}

export const COMPANY_INFO = {
  brandName: 'Central de Quitação',
  legalName: 'Serviços Financeiros e Regularização Ltda.',
  cnpj: '42.819.304/0001-58',
  address: 'Av. Paulista, 1842, Conj. 141 — Bela Vista, São Paulo/SP — CEP 01310-200',
  supportEmail: 'atendimento@centraldequitacao.com.br',
  supportPhone: '0800 724 8910',
  supportHours: 'Segunda a sexta-feira, das 08h às 20h · Sábados, das 09h às 14h',
  protocolCode: 'CQ-2026-84921',
  registeredEmailMask: 'cliente@emailcadastrado.com.br',
  registeredAddressSummary: 'Endereço informado no cadastro do serviço principal',
};

export const DELIVERY_OPTIONS: Record<DeliveryMethodId, DeliveryOption> = {
  email: {
    id: 'email',
    optionLabel: 'Opção 1',
    title: 'Receber por E-mail',
    shortTitle: 'Entrega Digital em PDF',
    subtitle: 'Receba sua Carta de Quitação em arquivo PDF de alta definição diretamente na sua caixa de entrada.',
    emissionFee: 13.9,
    shippingFee: 0,
    totalPrice: 13.9,
    estimatedTime: 'Até 40 minutos após a confirmação da taxa adicional',
    deliveryChannel: 'Envio digital para o endereço de e-mail informado',
    highlights: [
      'Entrega digital em PDF com selo visual de autenticidade e protocolo individual.',
      'Envio direto para o endereço de e-mail informado na solicitação.',
      'Acesso permanente ao documento digital para salvar, imprimir ou encaminhar.',
    ],
    includedItems: [
      'Emissão formal da Carta de Quitação em formato PDF autenticado',
      'Registro de protocolo exclusivo vinculado ao serviço concluído',
      'Envio digital prioritário para o e-mail selecionado',
      'Suporte dedicado caso precise de reenvio do arquivo digital',
    ],
    defaultCheckoutUrl: 'https://checkout.pagamentosimples.icu/z815594m',
  },
  correios: {
    id: 'correios',
    optionLabel: 'Opção 2',
    title: 'Receber pelos Correios',
    shortTitle: 'Documento Impresso + Postagem',
    subtitle: 'Receba a versão física impressa em papel timbrado, lacrada em envelope oficial com código de rastreamento.',
    emissionFee: 13.9,
    shippingFee: 11.0,
    totalPrice: 24.9,
    estimatedTime: 'Postagem em até 2 dias úteis · Entrega estimada de 5 a 7 dias úteis',
    deliveryChannel: 'Carta Registrada via Correios para o endereço cadastrado',
    highlights: [
      'Recebimento de documento impresso em papel de alta gramatura com envelope lacrado.',
      'Envio para o endereço cadastrado com código de rastreamento dos Correios.',
      'Prazo estimado de 5 a 7 dias úteis · Custo de impressão e postagem: R$ 11,00 (já incluso no total).',
    ],
    includedItems: [
      'Emissão formal e impressão em papel timbrado oficial com selo visual',
      'Envelope confidencial lacrado com identificação de protocolo',
      'Postagem registrada via Correios (R$ 11,00 inclusos no valor total)',
      'Envio do código de rastreamento por e-mail assim que postado',
    ],
    defaultCheckoutUrl: 'https://checkout.pagamentosimples.icu/7ht8s489',
  },
};

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function resolveCheckoutUrl(method: DeliveryMethodId): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramKey = method === 'email' ? 'checkout_email' : 'checkout_correios';
    const override = params.get(paramKey) || params.get('checkout_url');
    if (override && /^https?:\/\//i.test(override)) {
      return override;
    }
  }
  return DELIVERY_OPTIONS[method].defaultCheckoutUrl;
}
