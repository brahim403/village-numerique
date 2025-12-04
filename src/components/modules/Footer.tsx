import Link from 'next/link'
import { Shield, Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border-t border-purple-500/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-75"></div>
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full">
                  <Shield className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
                  <Sparkles className="absolute -top-1 -right-1 w-2 h-2 text-yellow-400 animate-spin" />
                </div>
              </div>
              <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Village Numérique Résistant
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Fait avec ❤️ pour un numérique libre, responsable et durable
            </p>
            <p className="text-gray-500 text-xs">
              Inspiré par l'esprit du collectif NIRD
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Explorer
            </h3>
            <div className="space-y-2">
              <Link href="/about-nird" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">
                Qu'est-ce que NIRD ?
              </Link>
              <Link href="/community" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">
                Communauté
              </Link>
              <Link href="/grimoire" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">
                Ressources
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Impact
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">50%</div>
                <div className="text-gray-500">Économies</div>
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">-70%</div>
                <div className="text-gray-500">CO₂</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            © 2024 Village Numérique Résistant - Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  )
}