"use client"

import { useState, useEffect, useRef } from 'react'
import { Shield, Sword, TrendingUp, AlertTriangle, CheckCircle, Trophy, Flame, Zap, Star, Crown, Sparkles, Target, Calculator } from 'lucide-react'
import Link from 'next/link'

interface ScoreData {
  overall: number
  dimensions: {
    system: number
    software: number
    data: number
    hardware: number
    awareness: number
  }
}

export default function DashboardPage() {
  const [scoreData, setScoreData] = useState<ScoreData | null>(null)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    // Simuler récupération du score depuis le diagnostic
    const mockScore: ScoreData = {
      overall: 65,
      dimensions: {
        system: 40,
        software: 70,
        data: 80,
        hardware: 60,
        awareness: 75
      }
    }
    setScoreData(mockScore)
  }, [])

  // Enhanced particle system like grimoire page
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    // Initialize magical particles
    const initParticles = Array.from({length: 100}, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 3 + 0.5,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'][Math.floor(Math.random() * 7)],
      pulse: Math.random() * Math.PI * 2
    }))
    
    setParticles(initParticles)
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.03)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx
        let newY = particle.y + particle.vy
        let newPulse = particle.pulse + 0.04
        
        if (newX < 0 || newX > canvas.width) particle.vx *= -1
        if (newY < 0 || newY > canvas.height) particle.vy *= -1
        
        // Enhanced particle with pulsing effect
        const pulseSize = particle.size * (1 + Math.sin(newPulse) * 0.3)
        
        ctx.beginPath()
        ctx.arc(newX, newY, pulseSize, 0, Math.PI * 2)
        
        // Multi-layer gradient for magical effect
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, pulseSize * 5)
        gradient.addColorStop(0, particle.color + 'ff')
        gradient.addColorStop(0.3, particle.color + '80')
        gradient.addColorStop(0.6, particle.color + '40')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        return { ...particle, x: newX, y: newY, pulse: newPulse }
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

  if (!scoreData) {
    return (
      <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
        {/* Particle canvas */}
        <canvas 
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none"
        />
        
        {/* Animated gradient overlay */}
        <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-emerald-900/20 animate-pulse"></div>
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 mb-4">
              <Trophy className="w-8 h-8 text-purple-400 animate-pulse" />
              <span className="text-purple-400 font-bold text-xl">CHARGEMENT</span>
            </div>
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-ping"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-ping animation-delay-200"></div>
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping animation-delay-400"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const getScoreColor = (score: number) => {
    if (score < 30) return 'from-red-400 to-rose-600'
    if (score < 60) return 'from-amber-400 to-orange-600'
    return 'from-emerald-400 to-green-600'
  }

  const getScoreGlow = (score: number) => {
    if (score < 30) return 'shadow-red-500/50'
    if (score < 60) return 'shadow-amber-500/50'
    return 'shadow-emerald-500/50'
  }

  const getScoreBg = (score: number) => {
    if (score < 30) return 'from-red-900/30 to-rose-900/30'
    if (score < 60) return 'from-amber-900/30 to-orange-900/30'
    return 'from-emerald-900/30 to-green-900/30'
  }

  const getProfile = (score: number) => {
    if (score < 30) return { name: "Esclave numérique", icon: AlertTriangle }
    if (score < 60) return { name: "Village en transition", icon: Sword }
    return { name: "Village résistant", icon: Shield }
  }

  const profile = getProfile(scoreData.overall)
  const ProfileIcon = profile.icon

  return (
    <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
      {/* Particle canvas */}
      <canvas 
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
      />
      
      {/* Animated gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-emerald-900/20 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Epic Game Header */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <h1 className="text-7xl font-black mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                TABLEAU DE BORD
              </span>
              <br />
              <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
                NIRD
              </span>
            </h1>
            
            <div className="flex justify-center items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
                  <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-ping"></div>
                </div>
                <span className="text-yellow-400 font-bold text-lg">{scoreData.overall}</span>
                <span className="text-gray-400 text-sm group-hover:text-yellow-400 transition-colors">SCORE TOTAL</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-gray-600 to-transparent"></div>
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
                  <div className="absolute inset-0 bg-orange-400/30 rounded-full blur-xl animate-pulse"></div>
                </div>
                <span className="text-orange-400 font-bold text-lg">LEVEL {Math.floor(scoreData.overall / 20) + 1}</span>
                <span className="text-gray-400 text-sm group-hover:text-orange-400 transition-colors">RANG</span>
              </div>
            </div>
          </div>
        </div>

        {/* Score principal gamifié */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className={`absolute inset-0 bg-gradient-to-r ${getScoreColor(scoreData.overall)} rounded-full blur-xl opacity-50 animate-pulse ${getScoreGlow(scoreData.overall)}`}></div>
                <div className={`relative bg-gradient-to-br ${getScoreBg(scoreData.overall)} p-6 rounded-full border-2 border-current transform transition-all duration-500 hover:scale-110 hover:rotate-12`}>
                  <ProfileIcon className={`w-16 h-16 text-white bg-gradient-to-r ${getScoreColor(scoreData.overall)} bg-clip-text text-transparent`} />
                </div>
              </div>
              
              <h2 className={`text-3xl font-black bg-gradient-to-r ${getScoreColor(scoreData.overall)} bg-clip-text text-transparent mb-4 animate-pulse`}>
                {profile.name}
              </h2>
              
              <div className="relative inline-block">
                <div className={`absolute inset-0 bg-gradient-to-r ${getScoreColor(scoreData.overall)} rounded-2xl blur-xl opacity-50 animate-pulse ${getScoreGlow(scoreData.overall)}`}></div>
                <div className={`relative bg-gradient-to-br ${getScoreBg(scoreData.overall)} rounded-2xl p-6 border-2 border-current transform transition-all duration-500 hover:scale-105`}>
                  <div className={`text-6xl font-black bg-gradient-to-r ${getScoreColor(scoreData.overall)} bg-clip-text text-transparent mb-2 animate-pulse`}>
                    {scoreData.overall}/100
                  </div>
                  <p className="text-gray-400 text-lg">Score de résistance numérique</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dimensions gamifiées */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
            <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 text-center">
              FORCES ET FAIBLESSES PAR DIMENSION
            </h3>
            <div className="space-y-6">
              <div className="group">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-white group-hover:text-blue-400 transition-colors">Système d'exploitation</span>
                  <span className={`font-black text-lg bg-gradient-to-r ${getScoreColor(scoreData.dimensions.system)} bg-clip-text text-transparent`}>
                    {scoreData.dimensions.system}/100
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 transform transition-all duration-1000 hover:scale-105"
                      style={{ width: `${scoreData.dimensions.system}%` }}
                    >
                      <div className="h-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-white group-hover:text-green-400 transition-colors">Logiciels</span>
                  <span className={`font-black text-lg bg-gradient-to-r ${getScoreColor(scoreData.dimensions.software)} bg-clip-text text-transparent`}>
                    {scoreData.dimensions.software}/100
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-4 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 transform transition-all duration-1000 hover:scale-105"
                      style={{ width: `${scoreData.dimensions.software}%` }}
                    >
                      <div className="h-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-white group-hover:text-purple-400 transition-colors">Données</span>
                  <span className={`font-black text-lg bg-gradient-to-r ${getScoreColor(scoreData.dimensions.data)} bg-clip-text text-transparent`}>
                    {scoreData.dimensions.data}/100
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 transform transition-all duration-1000 hover:scale-105"
                      style={{ width: `${scoreData.dimensions.data}%` }}
                    >
                      <div className="h-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-white group-hover:text-yellow-400 transition-colors">Matériel</span>
                  <span className={`font-black text-lg bg-gradient-to-r ${getScoreColor(scoreData.dimensions.hardware)} bg-clip-text text-transparent`}>
                    {scoreData.dimensions.hardware}/100
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-4 rounded-full bg-gradient-to-r from-yellow-600 to-orange-600 transform transition-all duration-1000 hover:scale-105"
                      style={{ width: `${scoreData.dimensions.hardware}%` }}
                    >
                      <div className="h-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">Sensibilisation</span>
                  <span className={`font-black text-lg bg-gradient-to-r ${getScoreColor(scoreData.dimensions.awareness)} bg-clip-text text-transparent`}>
                    {scoreData.dimensions.awareness}/100
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 transform transition-all duration-1000 hover:scale-105"
                      style={{ width: `${scoreData.dimensions.awareness}%` }}
                    >
                      <div className="h-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-blue-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommandations gamifiées */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
            <h3 className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-8 text-center">
              RECOMMANDATIONS STRATÉGIQUES
            </h3>
            <div className="space-y-6">
              {scoreData.dimensions.system < 50 && (
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-rose-600/20 rounded-2xl blur-xl animate-pulse"></div>
                  <div className="relative flex items-start space-x-4">
                    <div className="relative">
                      <AlertTriangle className="w-6 h-6 text-red-400 mt-1 animate-pulse" />
                      <div className="absolute inset-0 bg-red-400/30 rounded-full blur-lg animate-ping"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-red-400 mb-2 text-lg">PRIORITÉ HAUTE : SYSTÈME</h4>
                      <p className="text-red-300 mb-3">Testez Linux sur quelques machines pour gagner +20 points</p>
                      <Link href="/grimoire" className="inline-flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors group">
                        <span>Voir les alternatives</span>
                        <Zap className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {scoreData.dimensions.hardware < 70 && (
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-900/30 to-orange-900/30 border border-amber-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20 rounded-2xl blur-xl animate-pulse"></div>
                  <div className="relative flex items-start space-x-4">
                    <div className="relative">
                      <TrendingUp className="w-6 h-6 text-amber-400 mt-1 animate-pulse" />
                      <div className="absolute inset-0 bg-amber-400/30 rounded-full blur-lg animate-ping"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-amber-400 mb-2 text-lg">MOYENNE : MATÉRIEL</h4>
                      <p className="text-amber-300 mb-3">Prolongez la durée de vie de vos équipements pour gagner +15 points</p>
                      <Link href="/simulator" className="inline-flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors group">
                        <span>Calculer l'impact</span>
                        <Zap className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {scoreData.dimensions.software >= 70 && (
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900/30 to-green-900/30 border border-emerald-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-green-600/20 rounded-2xl blur-xl animate-pulse"></div>
                  <div className="relative flex items-start space-x-4">
                    <div className="relative">
                      <CheckCircle className="w-6 h-6 text-emerald-400 mt-1 animate-pulse" />
                      <div className="absolute inset-0 bg-emerald-400/30 rounded-full blur-lg animate-ping"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-emerald-400 mb-2 text-lg">EXCELLENT : LOGICIELS</h4>
                      <p className="text-emerald-300 mb-3">Continuez à généraliser les solutions libres</p>
                      <Link href="/community" className="inline-flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors group">
                        <span>Partager votre expérience</span>
                        <Zap className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions rapides gamifiées */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
            <h3 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-8 text-center">
              ACTIONS RAPIDES
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/diagnostic" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border border-blue-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 text-center">
                  <div className="relative inline-block mb-4">
                    <Target className="w-8 h-8 text-blue-400 mx-auto animate-pulse" />
                    <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-lg animate-ping"></div>
                  </div>
                  <span className="text-blue-400 font-bold text-lg group-hover:text-blue-300 transition-colors">Refaire le diagnostic</span>
                </div>
              </Link>
              
              <Link href="/simulator" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-900/50 to-emerald-900/50 border border-green-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 text-center">
                  <div className="relative inline-block mb-4">
                    <Calculator className="w-8 h-8 text-green-400 mx-auto animate-pulse" />
                    <div className="absolute inset-0 bg-green-400/30 rounded-full blur-lg animate-ping"></div>
                  </div>
                  <span className="text-green-400 font-bold text-lg group-hover:text-green-300 transition-colors">Simuler les économies</span>
                </div>
              </Link>
              
              <Link href="/grimoire" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 text-center">
                  <div className="relative inline-block mb-4">
                    <Sparkles className="w-8 h-8 text-purple-400 mx-auto animate-pulse" />
                    <div className="absolute inset-0 bg-purple-400/30 rounded-full blur-lg animate-ping"></div>
                  </div>
                  <span className="text-purple-400 font-bold text-lg group-hover:text-purple-300 transition-colors">Explorer le grimoire</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}