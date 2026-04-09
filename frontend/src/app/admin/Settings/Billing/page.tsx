'use client';

export default function BillingPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Billing</h1>
      <p className="text-sm text-gray-500 mb-6">Manage your subscription and payment details.</p>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">Current plan</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">Pro <span className="text-sm font-normal text-gray-500">(Free trial)</span></p>
          </div>
          <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
            Upgrade To Pro
          </button>
        </div>
        <p className="text-sm text-gray-500">Your free trial ends on April 26th. Add payment details to keep Pro features.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {['Payment method', 'Billing history', 'Invoices'].map((item) => (
          <div key={item} className="flex items-center justify-between px-5 py-4">
            <p className="text-sm font-medium text-gray-900">{item}</p>
            <button className="px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
              Manage
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
