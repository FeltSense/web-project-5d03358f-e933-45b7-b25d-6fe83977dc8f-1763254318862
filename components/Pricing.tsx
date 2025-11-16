'use client';

import { Check, Zap } from 'lucide-react';

const features = [
  'Real-time Inventory Tracking',
  'Customer Engagement Tools',
  'Advanced Analytics Dashboard',
  'Multi-location Support',
  'Automated Reporting',
  'Mobile App Access',
  '24/7 Priority Support',
  'Custom Integrations',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to transform your retail business, all in one powerful platform
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-12 text-white">
              <div className="flex items-center justify-center mb-6">
                <Zap className="h-12 w-12 text-yellow-400" />
              </div>
              <h3 className="text-4xl font-bold text-center mb-4">
                Professional Plan
              </h3>
              <p className="text-center text-blue-100 text-lg mb-8">
                Complete retail management solution
              </p>
              
              <div className="text-center mb-8">
                <div className="flex items-center justify-center">
                  <span className="text-6xl font-bold">$29</span>
                  <span className="text-2xl text-blue-200 ml-2">/month</span>
                </div>
                <p className="text-blue-200 mt-2">Billed monthly, cancel anytime</p>
              </div>

              <div className="flex justify-center mb-12">
                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-12 py-4 text-lg font-semibold text-blue-600 bg-white rounded-full hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:scale-105"
                >
                  Get Started Now
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <Check className="h-6 w-6 text-green-400" />
                    </div>
                    <span className="text-white">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-800 px-12 py-8">
              <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-500 p-2 rounded-full">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">30-Day Money-Back Guarantee</p>
                    <p className="text-blue-200 text-sm">No questions asked</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-500 p-2 rounded-full">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Instant Setup</p>
                    <p className="text-blue-200 text-sm">Get started in minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Trusted by over 500+ retail businesses worldwide</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-gray-400 font-semibold">SSL Encrypted</div>
              <div className="text-gray-400">•</div>
              <div className="text-gray-400 font-semibold">GDPR Compliant</div>
              <div className="text-gray-400">•</div>
              <div className="text-gray-400 font-semibold">PCI DSS Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}