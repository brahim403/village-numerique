"use client"

import { useState, useEffect, useRef } from 'react'
import { MapPin, Shield, Trophy, Flame, Search, Filter, Zap, Users, Star, Crown, Sparkles } from 'lucide-react'
import schoolsData from '@/data/schools.json'
import badgesData from '@/data/badges.json'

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

interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

export default function MapPage() {
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [hoveredSchool, setHoveredSchool] = useState<number | null>(null)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  // Advanced particle system
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    const initParticles = Array.from({length: 60}, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2 + 0.5,
      pulse: Math.random() * Math.PI * 2,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'][Math.floor(Math.random() * 7)]
    }))
    
    setParticles(initParticles)
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx
        let newY = particle.y + particle.vy
        let newVx = particle.vx
        let newVy = particle.vy
        let newPulse = particle.pulse + 0.04
        
        if (newX < 0 || newX > canvas.width) newVx *= -1
        if (newY < 0 || newY > canvas.height) newVy *= -1
        
        const pulseSize = particle.size * (1 + Math.sin(newPulse) * 0.3)
        
        ctx.beginPath()
        ctx.arc(newX, newY, pulseSize, 0, Math.PI * 2)
        
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, pulseSize * 4)
        gradient.addColorStop(0, particle.color + 'ff')
        gradient.addColorStop(0.5, particle.color + '40')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        return { ...particle, x: newX, y: newY, vx: newVx, vy: newVy, pulse: newPulse }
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

  const filteredSchools = schoolsData.filter(school =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-emerald-400 to-green-500'
    if (score >= 60) return 'from-blue-400 to-cyan-500'
    if (score >= 40) return 'from-amber-400 to-orange-500'
    return 'from-red-400 to-rose-500'
  }

  const getScoreGlow = (score: number) => {
    if (score >= 80) return 'shadow-emerald-500/50'
    if (score >= 60) return 'shadow-blue-500/50'
    if (score >= 40) return 'shadow-amber-500/50'
    return 'shadow-red-500/50'
  }

  const getBadgeIcon = (iconName: string) => {
    switch(iconName) {
      case 'shield': return Shield
      case 'crown': return Crown
      case 'star': return Star
      case 'zap': return Zap
      default: return Shield
    }
  }

  return (
    <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
      {/* Advanced particle canvas */}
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
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                CARTE DES VILLAGES
              </span>
            </h1>
            
            <div className="flex justify-center items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-bold">{schoolsData.length}</span>
                <span className="text-gray-400 text-sm">VILLAGES ACTIFS</span>
              </div>
              <div className="w-px h-6 bg-gray-600"></div>
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
                <span className="text-orange-400 font-bold">
                  {Math.round(schoolsData.reduce((acc, s) => acc + s.score, 0) / schoolsData.length)}
                </span>
                <span className="text-gray-400 text-sm">SCORE MOYEN</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
              Explorez la carte des établissements résistants et découvrez les pionniers du numérique libre
            </p>
          </div>

          {/* Search Interface */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-all duration-300"></div>
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6">
                <div className="flex items-center space-x-4">
                  <Search className="w-6 h-6 text-emerald-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un village..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-transparent text-white placeholder-gray-500 text-lg focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Grid - Game Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredSchools.map((school) => (
            <div
              key={school.id}
              onMouseEnter={() => setHoveredSchool(school.id)}
              onMouseLeave={() => setHoveredSchool(null)}
              onClick={() => setSelectedSchool(school)}
              className="relative group cursor-pointer transform transition-all duration-500 hover:scale-105"
            >
              {/* Card glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${getScoreColor(school.score)} rounded-2xl blur-xl opacity-0 group-hover:opacity-75 transition-opacity duration-300 ${getScoreGlow(school.score)}`}></div>
              
              {/* Main card */}
              <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-all duration-300">
                {/* Location indicator */}
                <div className="absolute -top-2 -right-2">
                  <div className="bg-gradient-to-r from-emerald-400 to-teal-500 p-2 rounded-full shadow-lg shadow-emerald-500/50">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                </div>
                
                {/* School info */}
                <div className="mb-4">
                  <h3 className="text-white font-bold text-lg group-hover:text-emerald-400 transition-colors mb-1">
                    {school.name}
                  </h3>
                  <p className="text-gray-500 text-sm">{school.city} ({school.department})</p>
                </div>

                {/* Score display */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-10 h-10 bg-gradient-to-br ${getScoreColor(school.score)} rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <span className={`text-xl font-black bg-gradient-to-r ${getScoreColor(school.score)} bg-clip-text text-transparent`}>
                        {school.score}
                      </span>
                      <p className="text-gray-500 text-xs">POINTS NIRD</p>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {school.badges.map((badgeId) => {
                    const badge = badgesData.find(b => b.id === badgeId)
                    if (!badge) return null
                    const IconComponent = getBadgeIcon(badge.icon)
                    return (
                      <div
                        key={badgeId}
                        className={`bg-gradient-to-r ${badge.color === 'green' ? 'from-emerald-500/20 to-green-500/20' : 
                          badge.color === 'blue' ? 'from-blue-500/20 to-cyan-500/20' :
                          badge.color === 'yellow' ? 'from-yellow-500/20 to-orange-500/20' :
                          badge.color === 'purple' ? 'from-purple-500/20 to-pink-500/20' :
                          badge.color === 'red' ? 'from-red-500/20 to-rose-500/20' :
                          'from-indigo-500/20 to-purple-500/20'} border border-current rounded-full p-1.5`}
                        title={badge.name}
                      >
                        <IconComponent className="w-3 h-3 text-white" />
                      </div>
                    )
                  })}
                </div>
              </div>
              
              {/* Hover overlay */}
              {hoveredSchool === school.id && (
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent rounded-2xl pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>

        {/* School Detail Modal */}
        {selectedSchool && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl border border-emerald-500/30 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getScoreColor(selectedSchool.score)} rounded-2xl flex items-center justify-center transform rotate-12`}>
                      <Crown className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        {selectedSchool.name}
                      </h2>
                      <p className="text-gray-400">{selectedSchool.city} ({selectedSchool.department})</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSchool(null)}
                    className="text-gray-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-gray-300 text-lg leading-relaxed">{selectedSchool.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 rounded-2xl p-6 border border-emerald-500/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <Trophy className="w-6 h-6 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">SCORE NIRD</span>
                    </div>
                    <span className={`text-3xl font-black bg-gradient-to-r ${getScoreColor(selectedSchool.score)} bg-clip-text text-transparent`}>
                      {selectedSchool.score}/100
                    </span>
                  </div>
                  <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border border-purple-500/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <Users className="w-6 h-6 text-purple-400" />
                      <span className="text-purple-400 font-bold">MEMBRES</span>
                    </div>
                    <span className="text-3xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                      {Math.floor(selectedSchool.score / 10) + 5}
                    </span>
                  </div>
                </div>

                {/* Badges Section */}
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-gray-700/50 mb-8">
                  <h3 className="text-xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                    RÉCOMPENSES
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedSchool.badges.map((badgeId) => {
                      const badge = badgesData.find(b => b.id === badgeId)
                      if (!badge) return null
                      const IconComponent = getBadgeIcon(badge.icon)
                      return (
                        <div key={badgeId} className="flex items-center space-x-3 bg-gray-800/50 rounded-xl p-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${badge.color === 'green' ? 'from-emerald-500 to-green-500' : 
                            badge.color === 'blue' ? 'from-blue-500 to-cyan-500' :
                            badge.color === 'yellow' ? 'from-yellow-500 to-orange-500' :
                            badge.color === 'purple' ? 'from-purple-500 to-pink-500' :
                            badge.color === 'red' ? 'from-red-500 to-rose-500' :
                            'from-indigo-500 to-purple-500'} rounded-lg flex items-center justify-center`}>
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-white font-bold text-sm">{badge.name}</div>
                            <div className="text-gray-500 text-xs">{badge.description}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-2xl font-bold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-emerald-500/50">
                    <div className="flex items-center justify-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>REJOINDRE</span>
                    </div>
                  </button>
                  <button 
                    onClick={() => setSelectedSchool(null)}
                    className="px-8 py-4 bg-gray-800 text-gray-400 rounded-2xl font-bold hover:bg-gray-700 transition-colors"
                  >
                    FERMER
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}