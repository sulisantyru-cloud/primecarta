import { useState } from 'react';
import { DeliveryMethodId } from './config/offerConfig';
import { Header } from './components/Header';
import { ConfirmationHero } from './components/ConfirmationHero';
import { DocumentShowcase } from './components/DocumentShowcase';
import { DeliveryOptions } from './components/DeliveryOptions';
import { CheckoutOffer, DeliveryDestinationData } from './components/CheckoutOffer';
import { TrustFooter } from './components/TrustFooter';
import { ActiveModalType, Modals } from './components/Modals';

export default function App() {
  const [selectedMethod, setSelectedMethod] = useState<DeliveryMethodId>('email');
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [checkoutDestination, setCheckoutDestination] = useState<DeliveryDestinationData | null>(
    null
  );

  const handleRequestCheckout = (destination: DeliveryDestinationData) => {
    setCheckoutDestination(destination);
    setActiveModal('checkout');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Header onOpenSupport={() => setActiveModal('support')} />

      <main className="flex-1">
        <ConfirmationHero />
        <DocumentShowcase />
        <DeliveryOptions
          selectedMethod={selectedMethod}
          onSelectMethod={setSelectedMethod}
        />
        <CheckoutOffer
          selectedMethod={selectedMethod}
          onSelectMethod={setSelectedMethod}
          onRequestCheckout={handleRequestCheckout}
          onSkipOffer={() => setActiveModal('skip')}
        />
      </main>

      <TrustFooter
        onOpenPrivacy={() => setActiveModal('privacy')}
        onOpenTerms={() => setActiveModal('terms')}
        onOpenSupport={() => setActiveModal('support')}
      />

      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        selectedMethod={selectedMethod}
        destination={checkoutDestination}
      />
    </div>
  );
}
