"use client"

import { useState, useEffect, useRef } from 'react'
import { Sword, Shield, Users, Trophy, Flame, Zap, Star, Crown, Sparkles, Target, BookOpen } from 'lucide-react'
import Link from 'next/link'

interface Chapter {
  id: number
  title: string
  icon: any
  content: string
  nextText: string
}

const chapters: Chapter[] = [
  {
    id: 1,
    title: "L'Empire des Big Tech",
    icon: Sword,
    content: "Dans le monde numérique d'aujourd'hui, un empire technologique domine tout. Windows 10 arrive en fin de vie, les licences coûtent cher, le matériel devient obsolète... Nos écoles sont dépendantes de géants qui décident pour nous.",
    nextText: "Découvrir la menace"
  },
  {
    id: 2,
    title: "Le Village Résistant",
    icon: Shield,
    content: "Mais comme dans l'histoire d'Astérix, un petit village tient bon ! Des écoles, des lycées, des collectivités commencent à résister. Elles choisissent des logiciels libres, réparent leur matériel, gardent leurs données locales.",
    nextText: "Rencontrer les résistants"
  },
  {
    id: 3,
    title: "L'Alliance NIRD",
    icon: Users,
    content: "Le Numérique Inclusif, Responsable et Durable (NIRD) unit ces villages. Partage d'expériences, entraide technique, économies réalisées... Chaque établissement qui rejoint l'alliance renforce la résistance !",
    nextText: "Rejoindre l'alliance"
  },
  {
    id: 4,
    title: "Votre Mission",
    icon: Trophy,
    content: "À vous de jouer ! Évaluez votre dépendance numérique, découvrez les alternatives libres, calculez les économies possibles. Devenez un village résistant et inspirez les autres !",
    nextText: "Commencer le diagnostic"
  }
]

export default function StoryPage() {
  const [currentChapter, setCurrentChapter] = useState(0)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  const nextChapter = () => {
    if (currentChapter < chapters.length - 1) {
      setCurrentChapter(currentChapter + 1)
    }
  }

  const prevChapter = () => {
    if (currentChapter > 0) {
      setCurrentChapter(currentChapter - 1)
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

  const chapter = chapters[currentChapter]
  const Icon = chapter.icon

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
              MODE
            </span>
            <br />
            <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
              HISTOIRE
            </span>
          </h1>
          
          <div className="flex justify-center items-center space-x-6 mb-6">
            <div className="flex items-center space-x-2 group">
              <div className="relative">
                <BookOpen className="w-6 h-6 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-ping"></div>
              </div>
              <span className="text-yellow-400 font-bold text-lg">{currentChapter + 1}/{chapters.length}</span>
              <span className="text-gray-400 text-sm group-hover:text-yellow-400 transition-colors">CHAPITRE</span>
            </div>
          </div>
        </div>

        {/* Progress bar gamifiée */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            <div className="flex space-x-2">
              {chapters.map((_, index) => (
                <div
                  key={index}
                  className={`flex-1 h-4 rounded-full overflow-hidden transform transition-all duration-500 hover:scale-105 ${
                    index <= currentChapter 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                      : 'bg-gray-700/50'
                  }`}
                >
                  {index <= currentChapter && (
                    <div className="h-full bg-white/20 animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg opacity-50 animate-pulse"></div>
          </div>
        </div>

        {/* Chapter content gamifié */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105">
            <div className="flex items-center mb-8">
              <div className="relative mr-6">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 rounded-full border-2 border-current transform transition-all duration-500 hover:scale-110 hover:rotate-12">
                  <Icon className="w-12 h-12 text-white bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent" />
                </div>
              </div>
              <h2 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {chapter.title}
              </h2>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
              <p className="relative text-gray-300 text-xl leading-relaxed mb-8 p-6">
                {chapter.content}
              </p>
            </div>

            {/* Navigation gamifiée */}
            <div className="flex justify-between items-center">
              <button
                onClick={prevChapter}
                disabled={currentChapter === 0}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-700/50 to-gray-600/50 border border-gray-500/30 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-600/20 to-gray-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center space-x-2 text-gray-300 group-hover:text-white transition-colors">
                  <Sword className="w-5 h-5" />
                  <span className="font-bold">Précédent</span>
                </div>
              </button>

              {currentChapter === chapters.length - 1 ? (
                <Link
                  href="/diagnostic"
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 flex items-center space-x-2 text-purple-300 group-hover:text-purple-200 transition-colors">
                    <Zap className="w-5 h-5" />
                    <span className="font-bold">Commencer le diagnostic</span>
                  </div>
                </Link>
              ) : (
                <button
                  onClick={nextChapter}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 flex items-center space-x-2 text-purple-300 group-hover:text-purple-200 transition-colors">
                    <Zap className="w-5 h-5" />
                    <span className="font-bold">{chapter.nextText}</span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Chapter indicators gamifiés */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="flex justify-center space-x-6">
            {chapters.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentChapter(index)}
                className={`group relative overflow-hidden rounded-full transform transition-all duration-500 hover:scale-110 ${
                  index === currentChapter
                    ? 'w-12 h-12 bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-2 border-purple-400'
                    : 'w-8 h-8 bg-gradient-to-br from-gray-700/50 to-gray-600/50 border border-gray-500/50 hover:border-purple-400/50'
                }`}
              >
                <div className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  index === currentChapter
                    ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20'
                    : 'bg-gradient-to-r from-purple-400/10 to-pink-400/10'
                }`}></div>
                {index === currentChapter && (
                  <div className="absolute inset-2 bg-white rounded-full animate-ping"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}