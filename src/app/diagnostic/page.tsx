"use client"

import { useState, useEffect, useRef } from 'react'
import { Calculator, Shield, AlertTriangle, Trophy, Flame, Zap, Star, Crown, Sparkles, Target, Sword } from 'lucide-react'
import Link from 'next/link'

interface Question {
  id: number
  question: string
  options: {
    text: string
    score: number
  }[]
}

const questions: Question[] = [
  {
    id: 1,
    question: "Quel système d'exploitation utilisez-vous principalement ?",
    options: [
      { text: "Windows 10/11", score: 0 },
      { text: "macOS", score: 2 },
      { text: "Linux (Ubuntu, Mint, etc.)", score: 10 },
      { text: "Mixte avec majorité Linux", score: 7 }
    ]
  },
  {
    id: 2,
    question: "Quelle suite bureautique est installée sur vos postes ?",
    options: [
      { text: "Microsoft Office", score: 0 },
      { text: "Google Workspace", score: 2 },
      { text: "LibreOffice/OpenOffice", score: 10 },
      { text: "Mixte avec majorité LibreOffice", score: 7 }
    ]
  },
  {
    id: 3,
    question: "Où sont stockées vos données principales ?",
    options: [
      { text: "Cloud Microsoft/Google", score: 0 },
      { text: "Cloud américain (Dropbox, etc.)", score: 1 },
      { text: "Cloud européen", score: 5 },
      { text: "Serveurs locaux/on-premise", score: 10 }
    ]
  },
  {
    id: 4,
    question: "Quel est votre rythme de renouvellement du matériel ?",
    options: [
      { text: "Tous les 3-4 ans", score: 0 },
      { text: "Tous les 5-6 ans", score: 5 },
      { text: "Plus de 6 ans ou réemploi", score: 10 },
      { text: "Réparation prioritaire", score: 8 }
    ]
  },
  {
    id: 5,
    question: "Quels outils de visioconférence utilisez-vous ?",
    options: [
      { text: "Zoom/Teams/Meet", score: 0 },
      { text: "Mixte avec alternatives libres", score: 5 },
      { text: "BigBlueButton/Jitsi", score: 10 },
      { text: "Pas de visioconférence", score: 3 }
    ]
  },
  {
    id: 6,
    question: "Comment gérez-vous les licences logicielles ?",
    options: [
      { text: "Achat de licences commerciales", score: 0 },
      { text: "Abonnements SaaS", score: 2 },
      { text: "Priorité aux logiciels libres", score: 10 },
      { text: "Mixte équilibré", score: 6 }
    ]
  },
  {
    id: 7,
    question: "Votre réseau interne est-il basé sur des solutions libres ?",
    options: [
      { text: "Solutions propriétaires uniquement", score: 0 },
      { text: "Mixte avec majorité propriétaire", score: 3 },
      { text: "Mixte avec majorité libre", score: 7 },
      { text: "Solutions libres (pfSense, etc.)", score: 10 }
    ]
  },
  {
    id: 8,
    question: "Comment sensibilisez-vous au numérique responsable ?",
    options: [
      { text: "Aucune action", score: 0 },
      { text: "Actions ponctuelles", score: 5 },
      { text: "Programme régulier", score: 8 },
      { text: "Démarche globale NIRD", score: 10 }
    ]
  }
]

export default function DiagnosticPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1))
  const [showResults, setShowResults] = useState(false)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = score
    setAnswers(newAnswers)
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

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    const totalScore = answers.reduce((sum, score) => sum + (score >= 0 ? score : 0), 0)
    const maxScore = questions.length * 10
    return Math.round((totalScore / maxScore) * 100)
  }

  const getProfile = (score: number) => {
    if (score < 30) return { name: "Esclave numérique", color: "from-red-400 to-rose-600", bg: "from-red-900/30 to-rose-900/30", icon: AlertTriangle }
    if (score < 60) return { name: "Village en transition", color: "from-amber-400 to-orange-600", bg: "from-amber-900/30 to-orange-900/30", icon: Calculator }
    return { name: "Village résistant", color: "from-emerald-400 to-green-600", bg: "from-emerald-900/30 to-green-900/30", icon: Shield }
  }

  if (showResults) {
    const score = calculateScore()
    const profile = getProfile(score)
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
            <h1 className="text-7xl font-black mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                VOTRE PROFIL
              </span>
              <br />
              <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
                NIRD
              </span>
            </h1>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105">
              <div className="text-center mb-8">
                <div className="relative inline-block mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${profile.color} rounded-full blur-xl opacity-50 animate-pulse`}></div>
                  <div className={`relative bg-gradient-to-br ${profile.bg} p-6 rounded-full border-2 border-current transform transition-all duration-500 hover:scale-110 hover:rotate-12`}>
                    <ProfileIcon className={`w-16 h-16 text-white bg-gradient-to-r ${profile.color} bg-clip-text text-transparent`} />
                  </div>
                </div>
                
                <h2 className={`text-3xl font-black bg-gradient-to-r ${profile.color} bg-clip-text text-transparent mb-4 animate-pulse`}>
                  {profile.name}
                </h2>
                
                <div className="relative inline-block">
                  <div className={`absolute inset-0 bg-gradient-to-r ${profile.color} rounded-2xl blur-xl opacity-50 animate-pulse`}></div>
                  <div className={`relative bg-gradient-to-br ${profile.bg} rounded-2xl p-6 border-2 border-current transform transition-all duration-500 hover:scale-105`}>
                    <div className={`text-6xl font-black bg-gradient-to-r ${profile.color} bg-clip-text text-transparent mb-2 animate-pulse`}>
                      {score}/100
                    </div>
                    <p className="text-gray-400 text-lg">Score de résistance numérique</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-8 text-center">
                  RECOMMANDATIONS STRATÉGIQUES
                </h3>
                <div className="space-y-6">
                  {score < 50 && (
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-rose-600/20 rounded-2xl blur-xl animate-pulse"></div>
                      <div className="relative flex items-start space-x-4">
                        <div className="relative">
                          <AlertTriangle className="w-6 h-6 text-red-400 mt-1 animate-pulse" />
                          <div className="absolute inset-0 bg-red-400/30 rounded-full blur-lg animate-ping"></div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-red-400 mb-2 text-lg">PRIORITÉS ABSOLUES</h4>
                          <ul className="text-red-300 space-y-2">
                            <li>• Installer LibreOffice sur au moins 50% des postes</li>
                            <li>• Mettre en place un serveur local pour les documents</li>
                            <li>• Tester Linux sur quelques machines</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  {score >= 50 && score < 80 && (
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-900/30 to-orange-900/30 border border-amber-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20 rounded-2xl blur-xl animate-pulse"></div>
                      <div className="relative flex items-start space-x-4">
                        <div className="relative">
                          <Calculator className="w-6 h-6 text-amber-400 mt-1 animate-pulse" />
                          <div className="absolute inset-0 bg-amber-400/30 rounded-full blur-lg animate-ping"></div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-amber-400 mb-2 text-lg">PROCHAINES ÉTAPES</h4>
                          <ul className="text-amber-300 space-y-2">
                            <li>• Généraliser les alternatives libres</li>
                            <li>• Former les équipes aux outils open source</li>
                            <li>• Optimiser la durée de vie du matériel</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  {score >= 80 && (
                    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900/30 to-green-900/30 border border-emerald-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-green-600/20 rounded-2xl blur-xl animate-pulse"></div>
                      <div className="relative flex items-start space-x-4">
                        <div className="relative">
                          <Shield className="w-6 h-6 text-emerald-400 mt-1 animate-pulse" />
                          <div className="absolute inset-0 bg-emerald-400/30 rounded-full blur-lg animate-ping"></div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-emerald-400 mb-2 text-lg">EXCELLENT PROGRESSION</h4>
                          <ul className="text-emerald-300 space-y-2">
                            <li>• Continuez à généraliser les solutions libres</li>
                            <li>• Partagez votre expérience avec d'autres</li>
                            <li>• Devenez un modèle NIRD</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-center space-x-6">
                <Link href="/dashboard" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border border-blue-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 text-center">
                    <div className="relative inline-block mb-4">
                      <Trophy className="w-8 h-8 text-blue-400 mx-auto animate-pulse" />
                      <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-lg animate-ping"></div>
                    </div>
                    <span className="text-blue-400 font-bold text-lg group-hover:text-blue-300 transition-colors">Voir mon dashboard</span>
                  </div>
                </Link>
                
                <Link href="/grimoire" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 text-center">
                    <div className="relative inline-block mb-4">
                      <Sparkles className="w-8 h-8 text-purple-400 mx-auto animate-pulse" />
                      <div className="absolute inset-0 bg-purple-400/30 rounded-full blur-lg animate-ping"></div>
                    </div>
                    <span className="text-purple-400 font-bold text-lg group-hover:text-purple-300 transition-colors">Explorer les solutions</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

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
              DÉTECTEUR DE
            </span>
            <br />
            <span className="text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent opacity-80">
              DÉPENDANCE
            </span>
          </h1>
          
          <div className="flex justify-center items-center space-x-6 mb-6">
            <div className="flex items-center space-x-2 group">
              <div className="relative">
                <Target className="w-6 h-6 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-ping"></div>
              </div>
              <span className="text-yellow-400 font-bold text-lg">{currentQuestion + 1}/{questions.length}</span>
              <span className="text-gray-400 text-sm group-hover:text-yellow-400 transition-colors">QUESTION</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105">
            <div className="mb-8">
              <div className="relative">
                <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                  <div 
                    className="h-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 transform transition-all duration-1000 hover:scale-105"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  >
                    <div className="h-full bg-white/20 animate-pulse"></div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg opacity-50 animate-pulse"></div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-8 text-center">
                {questions[currentQuestion].question}
              </h2>
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option.score)}
                    className={`group relative overflow-hidden rounded-2xl border-2 p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1 text-left ${
                      answers[currentQuestion] === option.score
                        ? 'border-purple-500 bg-gradient-to-br from-purple-900/30 to-pink-900/30'
                        : 'border-gray-600/50 bg-gradient-to-br from-gray-800/50 to-gray-700/50 hover:border-purple-400/50'
                    }`}
                  >
                    <div className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      answers[currentQuestion] === option.score
                        ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20'
                        : 'bg-gradient-to-r from-purple-400/10 to-pink-400/10'
                    }`}></div>
                    <div className="relative z-10 flex items-center space-x-4">
                      <div className={`relative w-6 h-6 rounded-full border-2 transform transition-all duration-300 ${
                        answers[currentQuestion] === option.score
                          ? 'border-purple-400 bg-purple-400 scale-110'
                          : 'border-gray-500 group-hover:border-purple-400'
                      }`}>
                        {answers[currentQuestion] === option.score && (
                          <div className="absolute inset-1 bg-white rounded-full animate-ping"></div>
                        )}
                      </div>
                      <span className={`text-lg font-medium transition-colors ${
                        answers[currentQuestion] === option.score
                          ? 'text-purple-300'
                          : 'text-gray-300 group-hover:text-purple-300'
                      }`}>
                        {option.text}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-700/50 to-gray-600/50 border border-gray-500/30 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-600/20 to-gray-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center space-x-2 text-gray-300 group-hover:text-white transition-colors">
                  <Sword className="w-5 h-5" />
                  <span className="font-bold">Précédent</span>
                </div>
              </button>
              
              <button
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === -1}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center space-x-2 text-purple-300 group-hover:text-purple-200 transition-colors">
                  <span className="font-bold">{currentQuestion === questions.length - 1 ? "Voir les résultats" : "Suivant"}</span>
                  <Zap className="w-5 h-5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}