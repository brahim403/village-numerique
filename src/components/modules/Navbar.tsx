"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Shield, Sword, Menu, X, Sparkles } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/story", label: "Histoire", color: "from-purple-400 to-pink-400" },
    { href: "/diagnostic", label: "Diagnostic", color: "from-blue-400 to-cyan-400" },
    { href: "/dashboard", label: "Dashboard", color: "from-green-400 to-emerald-400" },
    { href: "/map", label: "Carte", color: "from-yellow-400 to-orange-400" },
    { href: "/simulator", label: "Simulateur", color: "from-red-400 to-orange-400" },
    { href: "/grimoire", label: "Grimoire", color: "from-indigo-400 to-purple-400" },
    { href: "/community", label: "Communauté", color: "from-teal-400 to-cyan-400" },
    { href: "/hall-of-fame", label: "Panthéon", color: "from-amber-400 to-yellow-400" }
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-slate-900/80 via-purple-900/80 to-slate-900/80 backdrop-blur-lg border-b border-purple-500/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full transform transition-transform duration-300 group-hover:scale-110">
                <Shield className="w-8 h-8 text-yellow-300 drop-shadow-lg" />
                <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-spin" />
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Village Numérique Résistant
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-gray-300 hover:text-white transition-all duration-300 group"
              >
                <span className="relative z-10">{item.label}</span>
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300`}></div>
                <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 text-gray-300 hover:text-white transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-0 hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-gray-300 hover:text-white transition-all duration-300 relative group`}
              >
                <span className="relative z-10">{item.label}</span>
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300`}></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}