'use client'

import { Zap, Layout, Eye, Share2, Smartphone, Lock } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Drag & Drop Editor',
    description: 'Build stunning emails without code. Our intuitive editor makes it easy for anyone to create professional templates.'
  },
  {
    icon: Layout,
    title: '100+ Pre-built Templates',
    description: 'Start with professionally designed templates for any industry. Customize colors, fonts, and content in seconds.'
  },
  {
    icon: Eye,
    title: 'Real-time Preview',
    description: 'See exactly how your email looks across all devices and email clients before sending. No surprises.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'All templates are fully responsive. Your emails look perfect on phones, tablets, and desktops.'
  },
  {
    icon: Share2,
    title: 'Easy Export & Integration',
    description: 'Export HTML, integrate with any ESP, or connect directly to Mailchimp, ConvertKit, and more.'
  },
  {
    icon: Lock,
    title: 'Secure & Reliable',
    description: 'Bank-level security for your templates. Automatic backups and version history included.'
  }
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create, customize, and deploy beautiful email templates
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="p-8 border border-gray-200 rounded-lg hover:shadow-lg hover:border-primary-300 transition">
                <Icon className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
