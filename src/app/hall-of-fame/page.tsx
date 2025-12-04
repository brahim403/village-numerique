"use client"

import { useState, useEffect, useRef } from 'react'
import { Trophy, Crown, Star, Medal, Shield, Zap, Users, Flame, Award, Target } from 'lucide-react'
import schoolsData from '@/data/schools.json'

interface School {
  id: number
  name: string
  city: string
  department: string
  score: number
  badges: string[]
  description: string
  dateJoined: string
}

export default function HallOfFamePage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'top' | 'rising' | 'legends'>('all')
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string, shine: boolean}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  // Enhanced golden particle system with celebration effects
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    const initParticles = Array.from({length: 80}, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      size: Math.random() * 4 + 1,
      pulse: Math.random() * Math.PI * 2,
      color: ['#fbbf24', '#f59e0b', '#ef4444', '#dc2626', '#b91c1c', '#f97316', '#ea580c'][Math.floor(Math.random() * 7)],
      shine: Math.random() < 0.3
    }))
    
    setParticles(initParticles)
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx
        let newY = particle.y + particle.vy
        let newPulse = particle.pulse + 0.03
        
        if (newX < 0 || newX > canvas.width) particle.vx *= -1
        if (newY < 0 || newY > canvas.height) particle.vy *= -1
        
        // Enhanced golden glow with pulsing effect
        const pulseSize = particle.size * (1 + Math.sin(newPulse) * 0.3)
        
        ctx.beginPath()
        ctx.arc(newX, newY, pulseSize, 0, Math.PI * 2)
        
        // Multi-layer golden gradient
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, pulseSize * 6)
        gradient.addColorStop(0, particle.color + 'ff')
        gradient.addColorStop(0.2, particle.color + 'cc')
        gradient.addColorStop(0.5, particle.color + '60')
        gradient.addColorStop(0.8, particle.color + '20')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Enhanced glow effect
        ctx.shadowBlur = 30
        ctx.shadowColor = particle.color
        ctx.fill()
        ctx.shadowBlur = 0
        
        // Add sparkle effect for special particles
        if (particle.shine && Math.random() < 0.05) {
          ctx.beginPath()
          ctx.arc(newX, newY, pulseSize * 0.5, 0, Math.PI * 2)
          ctx.fillStyle = '#ffffff'
          ctx.fill()
        }
        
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

  // Sort schools by score
  const sortedSchools = [...schoolsData].sort((a, b) => b.score - a.score)
  
  // Filter schools based on category
  const getFilteredSchools = () => {
    switch(selectedCategory) {
      case 'top':
        return sortedSchools.slice(0, 10)
      case 'rising':
        return sortedSchools.filter(s => s.score >= 70 && s.score < 85)
      case 'legends':
        return sortedSchools.filter(s => s.score >= 90)
      default:
        return sortedSchools
    }
  }

  const filteredSchools = getFilteredSchools()

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-amber-500'
    if (rank === 2) return 'from-gray-300 to-gray-400'
    if (rank === 3) return 'from-amber-600 to-orange-700'
    return 'from-purple-400 to-indigo-500'
  }

  const getRankGlow = (rank: number) => {
    if (rank === 1) return 'shadow-yellow-500/50'
    if (rank === 2) return 'shadow-gray-400/50'
    if (rank === 3) return 'shadow-amber-600/50'
    return 'shadow-purple-500/50'
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return Crown
    if (rank === 2) return Medal
    if (rank === 3) return Award
    return Trophy
  }

  return (
    <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
      {/* Advanced particle canvas */}
      <canvas 
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
      />
      
      {/* Animated gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-amber-900/20 via-orange-900/20 to-red-900/20 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Epic Game Header */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <h1 className="text-7xl font-black mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                PANTHÉON
              </span>
              <br />
              <span className="text-4xl bg-gradient-to-r from-red-400 via-orange-400 to-amber-400 bg-clip-text text-transparent opacity-80">
                DES HÉROS
              </span>
            </h1>
            
            <div className="flex justify-center items-center space-x-8 mb-6">
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
                  <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-ping"></div>
                </div>
                <span className="text-yellow-400 font-bold text-xl">{sortedSchools.length}</span>
                <span className="text-gray-400 text-sm group-hover:text-yellow-400 transition-colors">CHAMPIONS</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-gray-600 to-transparent"></div>
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
                  <div className="absolute inset-0 bg-orange-400/30 rounded-full blur-xl animate-pulse"></div>
                </div>
                <span className="text-orange-400 font-bold text-xl">
                  {sortedSchools.filter(s => s.score >= 90).length}
                </span>
                <span className="text-gray-400 text-sm group-hover:text-orange-400 transition-colors">LÉGENDES</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-gray-600 to-transparent"></div>
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Crown className="w-6 h-6 text-amber-400 animate-spin" />
                  <div className="absolute inset-0 bg-amber-400/30 rounded-full blur-xl animate-pulse"></div>
                </div>
                <span className="text-amber-400 font-bold text-xl">
                  {sortedSchools.filter(s => s.score >= 95).length}
                </span>
                <span className="text-gray-400 text-sm group-hover:text-amber-400 transition-colors">MASTERS</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
              Honorer les établissements qui mènent la révolution du numérique libre
            </p>
          </div>

          {/* Category Selector */}
          <div className="flex justify-center space-x-2 mb-12">
            {[
              { key: 'all', label: 'TOUS', color: 'from-purple-600 to-indigo-600' },
              { key: 'top', label: 'TOP 10', color: 'from-yellow-600 to-amber-600' },
              { key: 'rising', label: 'ESPOIRS', color: 'from-blue-600 to-cyan-600' },
              { key: 'legends', label: 'LÉGENDES', color: 'from-red-600 to-orange-600' }
            ].map(category => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key as any)}
                className={`px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-110 ${
                  selectedCategory === category.key
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        {selectedCategory === 'all' && (
          <div className="max-w-4xl mx-auto mb-16">
            <div className="grid grid-cols-3 gap-4">
              {sortedSchools.slice(0, 3).map((school, index) => {
                const rank = index + 1
                const IconComponent = getRankIcon(rank)
                const height = rank === 1 ? 'h-96' : rank === 2 ? 'h-80' : 'h-64'
                
                return (
                  <div key={school.id} className="relative">
                    {/* Rank Badge */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <div className={`bg-gradient-to-r ${getRankColor(rank)} p-3 rounded-full shadow-lg ${getRankGlow(rank)}`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Enhanced podium with animations */}
                    <div className={`${height} bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-2xl border border-gray-700 relative overflow-hidden group cursor-pointer transform transition-all duration-700 hover:scale-105 hover:rotate-1`}>
                      <div className={`absolute inset-0 bg-gradient-to-r ${getRankColor(rank)} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                      <div className={`absolute inset-0 border-2 ${rank === 1 ? 'border-yellow-400/50' : rank === 2 ? 'border-gray-400/50' : 'border-amber-600/50'} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse`}></div>
                      
                      <div className="p-6 text-center">
                        <div className="mb-4">
                          <h3 className={`text-white font-bold text-lg group-hover:${rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-gray-300' : 'text-amber-400'} transition-colors transform group-hover:scale-105`}>
                            {school.name}
                          </h3>
                          <p className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">{school.city}</p>
                        </div>
                        
                        <div className="mb-4">
                          <div className={`text-3xl font-black bg-gradient-to-r ${getRankColor(rank)} bg-clip-text text-transparent animate-pulse ${rank === 1 ? 'animate-bounce' : ''}`}>
                            #{rank}
                          </div>
                          <p className="text-gray-400 text-sm group-hover:text-white transition-colors">CLASSEMENT</p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Score:</span>
                            <span className="text-yellow-400 font-bold">{school.score}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Badges:</span>
                            <span className="text-purple-400 font-bold">{school.badges.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Rankings Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredSchools.slice(selectedCategory === 'all' ? 3 : 0).map((school, index) => {
            const actualRank = sortedSchools.findIndex(s => s.id === school.id) + 1
            const IconComponent = getRankIcon(actualRank)
            
            return (
              <div
                key={school.id}
                className="relative group cursor-pointer transform transition-all duration-700 hover:scale-105 hover:rotate-1"
              >
                {/* Card glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${getRankColor(actualRank)} rounded-2xl blur-xl opacity-0 group-hover:opacity-75 transition-opacity duration-300 ${getRankGlow(actualRank)}`}></div>
                
                {/* Main card */}
                <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 hover:border-yellow-500/50 transition-all duration-300">
                  {/* Enhanced rank indicator with animations */}
                  <div className="absolute -top-2 -right-2 animate-bounce">
                    <div className={`bg-gradient-to-r ${getRankColor(actualRank)} p-2 rounded-full shadow-lg ${getRankGlow(actualRank)} animate-pulse`}>
                      <IconComponent className={`w-4 h-4 text-white ${actualRank <= 3 ? 'animate-spin' : ''}`} />
                    </div>
                    <div className={`absolute inset-0 ${actualRank === 1 ? 'bg-yellow-400' : actualRank === 2 ? 'bg-gray-400' : 'bg-amber-600'}/30 rounded-full blur-lg animate-ping`}></div>
                  </div>
                  
                  {/* Enhanced school info */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-white font-bold text-lg group-hover:${actualRank <= 3 ? (actualRank === 1 ? 'text-yellow-400' : actualRank === 2 ? 'text-gray-300' : 'text-amber-400') : 'text-purple-400'} transition-colors transform group-hover:scale-105`}>
                        {school.name}
                      </h3>
                      <div className={`text-2xl font-black bg-gradient-to-r ${getRankColor(actualRank)} bg-clip-text text-transparent ${actualRank <= 3 ? 'animate-pulse' : ''}`}>
                        #{actualRank}
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">{school.city} ({school.department})</p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-black bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                        {school.score}
                      </div>
                      <p className="text-gray-500 text-xs">POINTS</p>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                        {school.badges.length}
                      </div>
                      <p className="text-gray-500 text-xs">BADGES</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-amber-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${school.score}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Enhanced achievement badges with animations */}
                  <div className="flex flex-wrap gap-2">
                    {school.badges.slice(0, 3).map((badge, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-12 animate-pulse"
                      >
                        <Star className="w-4 h-4 text-amber-400 animate-pulse" />
                      </div>
                    ))}
                    {school.badges.length > 3 && (
                      <div className="w-8 h-8 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                        <span className="text-gray-400 text-xs font-bold">+{school.badges.length - 3}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Enhanced hover overlay with golden effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/30 to-transparent rounded-2xl pointer-events-none animate-pulse"></div>
                <div className="absolute inset-0 border-2 border-yellow-400/50 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600/20 to-amber-600/20 rounded-2xl blur-xl pointer-events-none opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              </div>
            )
          })}
        </div>

        {/* Stats Summary */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
            <h2 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent mb-6 text-center">
              STATISTIQUES DU PANTHÉON
            </h2>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent mb-2">
                  {sortedSchools.length}
                </div>
                <p className="text-gray-400 text-sm">TOTAL CHAMPIONS</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-2">
                  {Math.round(sortedSchools.reduce((acc, s) => acc + s.score, 0) / sortedSchools.length)}
                </div>
                <p className="text-gray-400 text-sm">SCORE MOYEN</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {sortedSchools.reduce((acc, s) => acc + s.badges.length, 0)}
                </div>
                <p className="text-gray-400 text-sm">BADGES TOTAUX</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2">
                  {sortedSchools.filter(s => s.score >= 90).length}
                </div>
                <p className="text-gray-400 text-sm">LÉGENDES VIVANTES</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}