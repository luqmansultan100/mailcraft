'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary-600">Mailcraft</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-600 hover:text-primary-600 transition">
              Features
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-primary-600 transition">
              Pricing
            </a>
            <a href="#faq" className="text-gray-600 hover:text-primary-600 transition">
              FAQ
            </a>
            <a href="#contact" className="text-gray-600 hover:text-primary-600 transition">
              Contact
            </a>
          </div>

          <div className="hidden md:flex space-x-4">
            <button className="px-6 py-2 text-primary-600 font-medium hover:bg-primary-50 rounded-lg transition">
              Sign In
            </button>
            <button className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition">
              Get Started
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#features" className="block py-2 text-gray-600 hover:text-primary-600">
              Features
            </a>
            <a href="#pricing" className="block py-2 text-gray-600 hover:text-primary-600">
              Pricing
            </a>
            <a href="#faq" className="block py-2 text-gray-600 hover:text-primary-600">
              FAQ
            </a>
            <a href="#contact" className="block py-2 text-gray-600 hover:text-primary-600">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
