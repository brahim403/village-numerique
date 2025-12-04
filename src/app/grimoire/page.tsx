"use client"

import { useState, useEffect, useRef } from 'react'
import { Star, Zap, Search, Filter, ChevronRight, Flame, Trophy, Sword, Crown, Sparkles, Gem, Heart } from 'lucide-react'
import toolsData from '@/data/tools.json'

interface Tool {
  id: number
  category: string
  proprietary: string
  alternative: string
  description: string
  difficulty: string
  potentialScore: number
  tutorial: {
    title: string
    steps: string[]
  }
}

export default function GrimoirePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [discoveredTools, setDiscoveredTools] = useState<Set<number>>(new Set())
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  const categories = ['all', ...Array.from(new Set(toolsData.map(tool => tool.category)))]

  const filteredTools = toolsData.filter(tool => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory
    const matchesSearch = tool.alternative.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.proprietary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'facile': return 'from-emerald-400 to-green-500'
      case 'moyen': return 'from-amber-400 to-orange-500'
      case 'difficile': return 'from-red-500 to-rose-600'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  const getDifficultyGlow = (difficulty: string) => {
    switch(difficulty) {
      case 'facile': return 'shadow-emerald-500/50'
      case 'moyen': return 'shadow-amber-500/50'
      case 'difficile': return 'shadow-red-500/50'
      default: return 'shadow-gray-500/50'
    }
  }

  // Advanced particle system
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    // Initialize particles
    const initParticles = Array.from({length: 100}, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2 + 0.5,
      pulse: Math.random() * Math.PI * 2,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'][Math.floor(Math.random() * 7)],
      life: 1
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
        
        if (newX < 0 || newX > canvas.width) newVx *= -1
        if (newY < 0 || newY > canvas.height) newVy *= -1
        
        // Draw particle with glow
        const pulseSize = particle.size * (1 + Math.sin(particle.pulse) * 0.3)
        
        ctx.beginPath()
        ctx.arc(newX, newY, pulseSize, 0, Math.PI * 2)
        
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, pulseSize * 4)
        gradient.addColorStop(0, particle.color + 'ff')
        gradient.addColorStop(0.5, particle.color + '40')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        return { ...particle, x: newX, y: newY, vx: newVx, vy: newVy, pulse: particle.pulse + 0.04 }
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

  const discoverTool = (toolId: number) => {
    if (!discoveredTools.has(toolId)) {
      setDiscoveredTools(prev => new Set(prev).add(toolId))
      // Create celebration effect
      const celebration = Array.from({length: 30}, (_, i) => ({
        id: Date.now() + i,
        x: 50,
        y: 50,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        size: Math.random() * 3 + 1,
        pulse: Math.random() * Math.PI * 2,
        color: ['#fbbf24', '#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 6)]
      }))
      setParticles(prev => [...prev, ...celebration])
      setTimeout(() => {
        setParticles(prev => prev.filter(p => !celebration.some(c => c.id === p.id)))
      }, 2000)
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
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                GRIMOIRE
              </span>
              <br />
              <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
                LIBRE
              </span>
            </h1>
            
            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
                <span className="text-yellow-400 font-bold">{discoveredTools.size}/{toolsData.length}</span>
                <span className="text-gray-400 text-sm">DÉCOUVERTS</span>
              </div>
              <div className="w-px h-6 bg-gray-600"></div>
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
                <span className="text-orange-400 font-bold">LEVEL {Math.floor(discoveredTools.size / 2) + 1}</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
              Maîtrisez les arcanes du logiciel libre et libérez votre potentiel numérique
            </p>
          </div>

          {/* Search Interface */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-all duration-300"></div>
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6">
                <div className="flex items-center space-x-4">
                  <Search className="w-6 h-6 text-purple-400" />
                  <input
                    type="text"
                    placeholder="Cherchez votre pouvoir..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsSearching(true)}
                    onBlur={() => setIsSearching(false)}
                    className="flex-1 bg-transparent text-white placeholder-gray-500 text-lg focus:outline-none"
                  />
                  {isSearching && (
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping animation-delay-200"></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping animation-delay-400"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Category Selector */}
          <div className="flex justify-center space-x-2 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-110 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {category === 'all' ? 'TOUT' : category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid - Game Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onMouseEnter={() => setHoveredCard(tool.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => {
                setSelectedTool(tool)
                discoverTool(tool.id)
              }}
              className={`relative group cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                discoveredTools.has(tool.id) ? 'scale-100' : 'scale-95 opacity-90'
              }`}
            >
              {/* Card glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${getDifficultyColor(tool.difficulty)} rounded-2xl blur-xl opacity-0 group-hover:opacity-75 transition-opacity duration-300 ${getDifficultyGlow(tool.difficulty)}`}></div>
              
              {/* Main card */}
              <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
                {/* Rarity indicator */}
                {discoveredTools.has(tool.id) && (
                  <div className="absolute -top-2 -right-2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-full shadow-lg shadow-yellow-500/50">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                
                {/* Tool icon and name */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${getDifficultyColor(tool.difficulty)} rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                      <Sword className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">
                        {tool.alternative}
                      </h3>
                      <p className="text-gray-500 text-sm">vs {tool.proprietary}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {tool.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(tool.difficulty)} bg-opacity-20 border border-current`}>
                      <span className={`text-xs font-bold bg-gradient-to-r ${getDifficultyColor(tool.difficulty)} bg-clip-text text-transparent`}>
                        {tool.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Gem className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400 font-bold">+{tool.potentialScore}</span>
                  </div>
                </div>
              </div>
              
              {/* Hover overlay */}
              {hoveredCard === tool.id && (
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-2xl pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>

        {/* Tool Detail Modal */}
        {selectedTool && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl border border-purple-500/30 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getDifficultyColor(selectedTool.difficulty)} rounded-2xl flex items-center justify-center transform rotate-12`}>
                      <Crown className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {selectedTool.alternative}
                      </h2>
                      <p className="text-gray-400">Défait {selectedTool.proprietary}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedTool(null)}
                    className="text-gray-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-gray-300 text-lg leading-relaxed">{selectedTool.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl p-6 border border-purple-500/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <Flame className="w-6 h-6 text-orange-400" />
                      <span className="text-orange-400 font-bold">PUISSANCE</span>
                    </div>
                    <span className={`text-2xl font-black bg-gradient-to-r ${getDifficultyColor(selectedTool.difficulty)} bg-clip-text text-transparent`}>
                      {selectedTool.difficulty.toUpperCase()}
                    </span>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 rounded-2xl p-6 border border-emerald-500/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <Gem className="w-6 h-6 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">GAIN</span>
                    </div>
                    <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                      +{selectedTool.potentialScore}
                    </span>
                  </div>
                </div>

                {/* Tutorial Section */}
                <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 rounded-2xl p-8 border border-purple-500/30">
                  <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
                    MANUEL D'ACTIVATION
                  </h3>
                  <ol className="space-y-4">
                    {selectedTool.tutorial.steps.map((step, index) => (
                      <li key={index} className="flex items-start space-x-4 group">
                        <div className="flex-shrink-0">
                          <div className={`w-8 h-8 bg-gradient-to-br ${getDifficultyColor(selectedTool.difficulty)} rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform`}>
                            <span className="text-white font-black text-sm">{index + 1}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <span className="text-gray-300 text-lg leading-relaxed">{step}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 mt-8">
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/50">
                    <div className="flex items-center justify-center space-x-2">
                      <Sword className="w-5 h-5" />
                      <span>ÉQUIPER</span>
                    </div>
                  </button>
                  <button 
                    onClick={() => setSelectedTool(null)}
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