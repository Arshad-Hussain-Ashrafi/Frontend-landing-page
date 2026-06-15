import { Check } from 'lucide-react'
import React from 'react'

const plans = [
  {
    name : "Starter",
    price : "$29",
    period : "/month",
    description : "Perfect for individuals and small teams getting started.",
    features : [
      "Up to 5 team members",
      "10 GB storage",
      "Basic analytics",
      "Email support",
      "Core features",
      "Mobile app access",
    ],
    popular : false,
  },
  {
    name: "Professional",
    price: "$99",
    period: "/month",
    description: "Ideal for growing businesses and teams.",
    features: [
      "Up to 50 team members",
      "100 GB storage",
      "Advanced analytics",
      "Priority support",
      "All features",
      "API access",
      "Custom integrations",
      "Advanced security",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with specific needs.",
    features: [
      "Unlimited team members",
      "Unlimited storage",
      "Enterprise analytics",
      "24/7 dedicated support",
      "All features",
      "Custom development",
      "SLA guarantee",
      "On-premise option",
      "Advanced compliance",
    ],
    popular: false,
  }
]

export default function Pricing() {
  return (
    <>
      <section className='py-24'>
        <div className="container mx-auto px-4 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className='text-5xl lg:text-6xl mb-6 font-semibold'> Simple, Transparent Pricing </h1>
            <p className='text-xl text-gray-600'> Choose the perfect plan for your needs. No hidden fees, cancel anytime. </p>
          </div>
        </div>

        <div className="container mx-auto mb-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`p-8 relative border rounded-2xl bg-white ${plan.popular
                ? "border-2 border-blue-600 shadow-2xl scale-105"
                : "border-gray-200"
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className='bg-blue-600 text-white px-4 py-1 rounded-full text-sm items-center'>
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className='text-2xl mb-2'> {plan.name} </h3>
                  <p className='text-gray-600 mb-6'> {plan.description} </p>
                  <div className="mb-6">
                    <span className='text-5xl'> {plan.price} </span>
                    <span className='text-gray-600'> {plan.period} </span>
                  </div>
                  <button className={`w-full py-3 rounded-lg transition-colors 
                  ${plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}>
                    Get Started
                  </button>
                </div>
                <ul className='space-y-4'>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className='flex items-center'>
                      <Check className="size-5 text-blue-600 mr-3 flex-shrink-0" />
                      <span className='text-gray-700'> {feature} </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className='text-4xl text-center mb-12 font-semibold'> Frequently Asked Questions </h2>
            <div className="space-y-6">
              {[
                {
                  q: "Can I change my plan later?",
                  a: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards, PayPal, and wire transfers for Enterprise plans."
                },
                {
                  q: "Is there a free trial?",
                  a: "Yes, all plans come with a 14-day free trial. No credit card required."
                },
                {
                  q: "What happens if I cancel?",
                  a: "You can cancel anytime. Your account will remain active until the end of your billing period."
                },
              ].map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className='text-xl mb-2'> {faq.q} </h3>
                  <p className='text-gray-600'> {faq.a} </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
