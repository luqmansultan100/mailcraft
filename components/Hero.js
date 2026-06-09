'use client'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
          Create Beautiful Email Templates
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Design responsive, professional email templates in minutes. No coding required. Perfect for marketing, newsletters, and transactional emails.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition shadow-lg">
            Start Building Free
          </button>
          <button className="px-8 py-4 border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition">
            Watch Demo
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-6">✓ No credit card required • ✓ Free forever plan • ✓ 30+ templates included</p>
      </div>
    </section>
  )
}
