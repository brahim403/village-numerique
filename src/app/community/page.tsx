"use client"

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, Users, Lightbulb, Trophy, Flame, Zap, Star, Crown, Sparkles, Target, Sword } from 'lucide-react'

interface Message {
  id: number
  author: string
  school: string
  category: 'question' | 'tip' | 'success'
  content: string
  date: string
  likes: number
}

const mockMessages: Message[] = [
  {
    id: 1,
    author: "Marie L.",
    school: "Lycée Carnot - Bruay-la-Buissière",
    category: "success",
    content: "Nous avons passé 50 postes sous Linux et économisé 15 000€ en licences !",
    date: "2024-11-28",
    likes: 23
  },
  {
    id: 2,
    author: "Thomas B.",
    school: "Collège Victor Hugo",
    category: "question",
    content: "Comment remplacer Microsoft Teams pour la visioconférence ?",
    date: "2024-11-27",
    likes: 12
  },
  {
    id: 3,
    author: "Sophie M.",
    school: "École Jules Ferry",
    category: "tip",
    content: "Utilisez BigBlueButton + Nextcloud, c'est libre et fonctionne très bien !",
    date: "2024-11-26",
    likes: 18
  }
]

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'question' | 'tip' | 'success'>('all')
  const [messages, setMessages] = useState(mockMessages)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  const filteredMessages = messages.filter(msg => 
    selectedCategory === 'all' || msg.category === selectedCategory
  )

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'question': return MessageCircle
      case 'tip': return Lightbulb
      case 'success': return Trophy
      default: return Users
    }
  }

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'question': return 'from-blue-400 to-cyan-600'
      case 'tip': return 'from-green-400 to-emerald-600'
      case 'success': return 'from-amber-400 to-orange-600'
      default: return 'from-gray-400 to-slate-600'
    }
  }

  const getCategoryBg = (category: string) => {
    switch(category) {
      case 'question': return 'from-blue-900/30 to-cyan-900/30'
      case 'tip': return 'from-green-900/30 to-emerald-900/30'
      case 'success': return 'from-amber-900/30 to-orange-900/30'
      default: return 'from-gray-900/30 to-slate-900/30'
    }
  }

  // Enhanced particle system like grimoire page
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    // Initialize magical particles
    const initParticles = Array.from({length: 80}, (_, i) => ({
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
        
        const pulseSize = particle.size * (1 + Math.sin(newPulse) * 0.3)
        
        ctx.beginPath()
        ctx.arc(newX, newY, pulseSize, 0, Math.PI * 2)
        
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
          <h1 className="text-7xl font-black mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
              VILLAGE
            </span>
            <br />
            <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
              CHAT
            </span>
          </h1>
          
          <div className="flex justify-center items-center space-x-6 mb-6">
            <div className="flex items-center space-x-2 group">
              <div className="relative">
                <Users className="w-6 h-6 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-ping"></div>
              </div>
              <span className="text-yellow-400 font-bold text-lg">{messages.length}</span>
              <span className="text-gray-400 text-sm group-hover:text-yellow-400 transition-colors">MESSAGES</span>
            </div>
          </div>
        </div>

        {/* Category filters gamifiés */}
        <div className="flex justify-center mb-16">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-4 flex space-x-4">
            {['all', 'question', 'tip', 'success'].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category as any)}
                className={`group relative overflow-hidden rounded-2xl border-2 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1 ${
                  selectedCategory === category
                    ? 'border-purple-500 bg-gradient-to-br from-purple-900/30 to-pink-900/30'
                    : 'border-gray-600/50 bg-gradient-to-br from-gray-800/50 to-gray-700/50 hover:border-purple-400/50'
                }`}
              >
                <div className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20'
                    : 'bg-gradient-to-r from-purple-400/10 to-pink-400/10'
                }`}></div>
                <div className="relative z-10">
                  <span className={`font-black text-lg transition-colors ${
                    selectedCategory === category
                      ? 'text-purple-300'
                      : 'text-gray-300 group-hover:text-purple-300'
                  }`}>
                    {category === 'all' ? 'TOUT' : 
                     category === 'question' ? 'QUESTIONS' :
                     category === 'tip' ? 'ASTUCES' : 'SUCCÈS'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Messages list gamifiés */}
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredMessages.map((message) => {
            const Icon = getCategoryIcon(message.category)
            return (
              <div key={message.id} className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-r ${getCategoryColor(message.category)} rounded-full blur-xl opacity-50 animate-pulse`}></div>
                        <div className={`relative bg-gradient-to-br ${getCategoryBg(message.category)} p-3 rounded-full border-2 border-current transform transition-all duration-500 hover:scale-110 hover:rotate-12`}>
                          <Icon className={`w-6 h-6 text-white bg-gradient-to-r ${getCategoryColor(message.category)} bg-clip-text text-transparent`} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-black text-white text-lg mb-1">{message.author}</h3>
                        <p className="text-gray-400 text-sm">{message.school}</p>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm font-mono">{message.date}</span>
                  </div>
                  
                  <p className="text-gray-300 text-lg mb-6 leading-relaxed">{message.content}</p>
                  
                  <div className="flex items-center space-x-6">
                    <button className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-700/50 to-gray-600/50 border border-gray-500/30 p-3 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-600/20 to-gray-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10 flex items-center space-x-2 text-gray-300 group-hover:text-white transition-colors">
                        <Users className="w-5 h-5" />
                        <span className="font-bold">{message.likes}</span>
                      </div>
                    </button>
                    
                    <button className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-3 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10 flex items-center space-x-2 text-purple-300 group-hover:text-purple-200 transition-colors">
                        <MessageCircle className="w-5 h-5" />
                        <span className="font-bold">RÉPONDRE</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Add message form gamifié */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105">
            <h2 className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-8 text-center">
              PARTAGER VOTRE EXPÉRIENCE
            </h2>
            <div className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full p-4 bg-gradient-to-br from-gray-800/50 to-gray-700/50 border border-gray-600/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transform transition-all duration-300 hover:border-purple-500"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Votre établissement"
                  className="w-full p-4 bg-gradient-to-br from-gray-800/50 to-gray-700/50 border border-gray-600/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transform transition-all duration-300 hover:border-purple-500"
                />
              </div>
              <div className="relative">
                <textarea
                  placeholder="Votre message..."
                  rows={4}
                  className="w-full p-4 bg-gradient-to-br from-gray-800/50 to-gray-700/50 border border-gray-600/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transform transition-all duration-300 hover:border-purple-500"
                />
              </div>
              <button className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1 w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center justify-center space-x-2 text-purple-300 group-hover:text-purple-200 transition-colors">
                  <Zap className="w-6 h-6" />
                  <span className="font-black text-lg">ENVOYER</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}