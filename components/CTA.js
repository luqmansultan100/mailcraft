'use client'

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Ready to Create Amazing Email Templates?
        </h2>
        <p className="text-xl mb-8 text-green-100">
          Join thousands of creators and marketers using Mailcraft to build beautiful emails.
        </p>
        <button className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition shadow-lg">
          Start Free Today
        </button>
        <p className="text-sm text-green-100 mt-4">✓ No credit card required • ✓ Free forever plan available</p>
      </div>
    </section>
  )
}
