import type { BillingTab } from '../../../../types/billing.types';

type Props = { onTabChange?: (tab: BillingTab) => void };

export function BillingPaymentMethodsTab({ onTabChange }: Props) {
  return (
    <div className="py-3">
      <p className="text-sm text-gray-800 leading-relaxed">
        To add a payment method, first visit the{' '}
        <button onClick={() => onTabChange?.('Settings')} className="text-blue-600 hover:underline">
          Settings tab
        </button>{' '}
        to add your team&apos;s billing address.
      </p>
    </div>
  );
}
