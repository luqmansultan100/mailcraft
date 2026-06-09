'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Do I need coding skills to use Mailcraft?',
    answer: 'No! Mailcraft is designed for everyone. Our drag-and-drop editor makes it easy to create professional emails without any coding knowledge.'
  },
  {
    question: 'Can I export my templates?',
    answer: 'Yes! You can export your templates as HTML and use them with any email service provider or platform that accepts HTML emails.'
  },
  {
    question: 'Are the templates mobile-friendly?',
    answer: 'Absolutely! All our templates are fully responsive and tested across all major email clients and devices.'
  },
  {
    question: 'What email services do you integrate with?',
    answer: 'We integrate with Mailchimp, ConvertKit, Brevo, ActiveCampaign, and many more. You can also export as HTML for any other service.'
  },
  {
    question: 'Is there a free plan?',
    answer: 'Yes! Our Free plan includes everything you need to get started with up to 5 templates. No credit card required.'
  },
  {
    question: 'What support do you offer?',
    answer: 'We offer community support for Free users, email support for Pro users, and dedicated support for Enterprise customers.'
  }
]

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
      >
        <span className="font-semibold text-gray-900">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary-600 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <p className="text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQs() {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  )
}
