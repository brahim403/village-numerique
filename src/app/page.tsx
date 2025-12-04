"use client"

import { useState, useEffect, useRef } from 'react'
import { Shield, Sword, Users, BookOpen, Sparkles, Trophy, Zap, Heart, Star, ArrowRight, ChevronRight, Flame, Crown, Target } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, color: string, life: number}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  // Advanced particle system like Grimoire
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    const initParticles = Array.from({length: 120}, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 3 + 1,
      color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'][Math.floor(Math.random() * 6)],
      life: 1
    }))
    
    setParticles(initParticles)
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.03)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx
        let newY = particle.y + particle.vy
        let newVx = particle.vx
        let newVy = particle.vy
        let newLife = particle.life
        
        if (newX < 0 || newX > canvas.width) newVx *= -1
        if (newY < 0 || newY > canvas.height) newVy *= -1
        
        // Particle fade effect
        newLife = Math.max(0.3, newLife - 0.002)
        if (Math.random() < 0.01) newLife = 1
        
        // Draw particle with advanced glow
        ctx.beginPath()
        ctx.arc(newX, newY, particle.size, 0, Math.PI * 2)
        
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, particle.size * 6)
        gradient.addColorStop(0, particle.color + Math.floor(newLife * 255).toString(16).padStart(2, '0'))
        gradient.addColorStop(0.3, particle.color + '40')
        gradient.addColorStop(0.6, particle.color + '20')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Shadow glow effect
        ctx.shadowBlur = 15
        ctx.shadowColor = particle.color
        ctx.fill()
        ctx.shadowBlur = 0
        
        return { ...particle, x: newX, y: newY, vx: newVx, vy: newVy, life: newLife }
      }))
      
      animationRef.current = requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const mainActions = [
    {
      title: "DIAGNOSTIC NIRD",
      description: "Évaluez votre résilience numérique",
      icon: Target,
      href: "/diagnostic",
      color: "from-blue-600 to-cyan-600",
      glowColor: "shadow-blue-500/50",
      difficulty: "DÉBUTANT"
    },
    {
      title: "GRIMOIRE",
      description: "Catalogue des outils libres puissants",
      icon: BookOpen,
      href: "/grimoire",
      color: "from-purple-600 to-indigo-600",
      glowColor: "shadow-purple-500/50",
      difficulty: "EXPERT"
    },
    {
      title: "CARTE DES ALLIÉS",
      description: "Localisez les villages résistants",
      icon: Heart,
      href: "/map",
      color: "from-emerald-600 to-green-600",
      glowColor: "shadow-emerald-500/50",
      difficulty: "INTERMÉDIAIRE"
    },
    {
      title: "SIMULATEUR",
      description: "Calculez votre impact stratégique",
      icon: Zap,
      href: "/simulator",
      color: "from-amber-600 to-orange-600",
      glowColor: "shadow-amber-500/50",
      difficulty: "AVANCÉ"
    }
  ]

  return (
    <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
      {/* Advanced particle canvas like Grimoire */}
      <canvas 
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none opacity-80"
      />
      
      {/* Animated gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-emerald-900/30 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Epic Game Header - No Icon, Stylized Name */}
        <div className="text-center mb-20">
          <div className="mb-12">
            {/* Main title with gaming font style */}
            <h1 className="text-8xl font-black mb-2 tracking-tight leading-none">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                VILLAGE NUMÉRIQUE
              </span>
              <br />
              <span className="text-7xl bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent drop-shadow-2xl">
                RÉSISTANT
              </span>
            </h1>
            
            {/* Subtitle with glow effect */}
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-xl opacity-50 animate-pulse"></div>
              <p className="relative text-gray-300 text-xl font-light tracking-widest uppercase">
                La Révolution du Numérique Libre Commence Ici
              </p>
            </div>
            
            {/* Live stats bar */}
            <div className="flex justify-center items-center space-x-8 mb-8">
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
                <span className="text-orange-400 font-black text-lg">12</span>
                <span className="text-gray-500 text-sm uppercase tracking-wider">Villages</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-gray-600 to-transparent"></div>
              <div className="flex items-center space-x-2">
                <Users className="w-6 h-6 text-blue-400 animate-pulse" />
                <span className="text-blue-400 font-black text-lg">3,421</span>
                <span className="text-gray-500 text-sm uppercase tracking-wider">Résistants</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-gray-600 to-transparent"></div>
              <div className="flex items-center space-x-2">
                <Crown className="w-6 h-6 text-yellow-400 animate-spin" />
                <span className="text-yellow-400 font-black text-lg">78</span>
                <span className="text-gray-500 text-sm uppercase tracking-wider">Score Moyen</span>
              </div>
            </div>
          </div>
        </div>

        {/* Game-style Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {mainActions.map((action, index) => {
            const IconComponent = action.icon
            return (
              <Link
                key={index}
                href={action.href}
                className="group relative overflow-hidden rounded-3xl transform transition-all duration-700 hover:scale-105 hover:rotate-1"
              >
                {/* Advanced card glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${action.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 ${action.glowColor}`}></div>
                
                {/* Main card with glassmorphism */}
                <div className="relative bg-gray-900/80 backdrop-blur-2xl border border-gray-800/50 rounded-3xl p-8 hover:border-white/30 transition-all duration-500">
                  {/* Difficulty badge */}
                  <div className="absolute top-4 right-4">
                    <div className={`bg-gradient-to-r ${action.color} px-3 py-1 rounded-full text-xs font-black text-white shadow-lg`}>
                      {action.difficulty}
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className={`bg-gradient-to-br ${action.color} p-4 rounded-2xl shadow-2xl ${action.glowColor} transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-3xl`}>
                      <IconComponent className="w-10 h-10 text-white drop-shadow-lg" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-3xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                        {action.title}
                      </h3>
                      <p className="text-gray-400 text-lg mb-6 font-light">{action.description}</p>
                      
                      <div className="flex items-center space-x-3 text-lg text-gray-500 group-hover:text-white transition-all duration-300">
                        <span className="font-bold uppercase tracking-wider">Lancer</span>
                        <ArrowRight className="w-5 h-5 transform transition-all duration-500 group-hover:translate-x-3 group-hover:scale-125" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Advanced hover overlay with gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
            )
          })}
        </div>

        {/* Epic Stats Dashboard */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-2xl rounded-3xl border border-gray-700/50 p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-3 mb-4">
                <Trophy className="w-8 h-8 text-yellow-400 animate-pulse" />
                <h2 className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                  ÉTAT DE LA RÉSISTANCE
                </h2>
                <Trophy className="w-8 h-8 text-yellow-400 animate-pulse" />
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3 transform transition-transform duration-300 group-hover:scale-110">
                  89%
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">Transition Libre</p>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-3 transform transition-transform duration-300 group-hover:scale-110">
                  156K
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">Économies (€)</p>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3 transform transition-transform duration-300 group-hover:scale-110">
                  42T
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">CO₂ Évité (kg)</p>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-3 transform transition-transform duration-300 group-hover:scale-110">
                  7.2K
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">Outils Déployés</p>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <Link 
                href="/dashboard"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-black text-lg transform transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50"
              >
                <span className="uppercase tracking-wider">Accéder au Dashboard</span>
                <ChevronRight className="w-6 h-6 transform transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}