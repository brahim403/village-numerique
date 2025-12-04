"use client"

import { useState, useEffect, useRef } from 'react'
import { Calculator, TrendingUp, Zap, DollarSign, Leaf, Shield, Play, RefreshCw, Trophy, Flame } from 'lucide-react'

export default function SimulatorPage() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [results, setResults] = useState<any>(null)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number, size: number, pulse: number, color: string}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  // Simulation parameters
  const [params, setParams] = useState({
    students: 500,
    computers: 200,
    servers: 10,
    cloudStorage: 1000,
    softwareLicenses: 50,
    currentOS: 'windows'
  })

  // Enhanced particle system with calculation effects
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
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 3 + 0.5,
      color: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899'][Math.floor(Math.random() * 6)],
      pulse: Math.random() * Math.PI * 2,
      dataFlow: Math.random() < 0.3
    }))
    
    setParticles(initParticles)
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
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
        
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, pulseSize * 3)
        gradient.addColorStop(0, particle.color + 'ff')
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

  const runSimulation = async () => {
    setIsSimulating(true)
    setCurrentStep(0)
    
    const steps = [
      { name: "Analyse de l'infrastructure", duration: 1000 },
      { name: "Calcul des économies", duration: 1500 },
      { name: "Impact environnemental", duration: 1200 },
      { name: "Génération du rapport", duration: 800 }
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i)
      await new Promise(resolve => setTimeout(resolve, steps[i].duration))
    }
    
    const savings = {
      software: params.softwareLicenses * 150,
      hardware: params.computers * 200,
      cloud: params.cloudStorage * 0.5,
      total: 0
    }
    savings.total = savings.software + savings.hardware + savings.cloud
    
    const environmental = {
      co2Reduction: params.computers * 150,
      energySaved: params.servers * 500,
      treesEquivalent: Math.floor((params.computers * 150) / 21)
    }
    
    const nirdScore = Math.min(100, Math.floor(
      (savings.total / 1000) * 10 + 
      (environmental.co2Reduction / 1000) * 15 + 
      (params.students / 100) * 5
    ))
    
    setResults({
      savings,
      environmental,
      nirdScore,
      recommendations: [
        "Remplacer Windows par Linux sur 80% des postes",
        "Migrer vers Nextcloud pour le stockage cloud",
        "Utiliser LibreOffice suite bureautique",
        "Optimiser les serveurs avec des solutions open source"
      ]
    })
    
    setIsSimulating(false)
  }

  return (
    <div className="min-h-screen bg-black pt-24 relative overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-60" />
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-emerald-900/20 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-16">
          <h1 className="text-7xl font-black mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
              SIMULATEUR NIRD
            </span>
          </h1>
          <p className="text-gray-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
            Calculez vos économies et impact environnemental avec le numérique libre
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
            <h2 className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-6">
              PARAMÈTRES DE SIMULATION
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Nombre d'étudiants</label>
                <input
                  type="number"
                  value={params.students}
                  onChange={(e) => setParams({...params, students: parseInt(e.target.value) || 0})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Nombre d'ordinateurs</label>
                <input
                  type="number"
                  value={params.computers}
                  onChange={(e) => setParams({...params, computers: parseInt(e.target.value) || 0})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Nombre de serveurs</label>
                <input
                  type="number"
                  value={params.servers}
                  onChange={(e) => setParams({...params, servers: parseInt(e.target.value) || 0})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Stockage cloud (GB)</label>
                <input
                  type="number"
                  value={params.cloudStorage}
                  onChange={(e) => setParams({...params, cloudStorage: parseInt(e.target.value) || 0})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Licences logicielles</label>
                <input
                  type="number"
                  value={params.softwareLicenses}
                  onChange={(e) => setParams({...params, softwareLicenses: parseInt(e.target.value) || 0})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Système actuel</label>
                <select
                  value={params.currentOS}
                  onChange={(e) => setParams({...params, currentOS: e.target.value})}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:outline-none"
                >
                  <option value="windows">Windows</option>
                  <option value="macos">macOS</option>
                  <option value="linux">Linux</option>
                </select>
              </div>
            </div>

            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full mt-8 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-2xl font-black text-lg transform hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center space-x-3">
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-6 h-6 animate-spin" />
                    <span>SIMULATION EN COURS...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6" />
                    <span>LANCER LA SIMULATION</span>
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        {isSimulating && (
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-2xl p-6 border border-amber-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <Calculator className="w-6 h-6 text-amber-400 animate-pulse" />
                <span className="text-amber-400 font-bold">SIMULATION EN COURS</span>
              </div>
              <div className="space-y-3">
                {["Analyse", "Calculs", "Impact", "Rapport"].map((step, index) => (
                  <div key={step} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index <= currentStep ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-gray-700'
                    }`}>
                      {index < currentStep ? (
                        <span className="text-white text-sm">✓</span>
                      ) : (
                        <span className="text-white text-sm font-bold">{index + 1}</span>
                      )}
                    </div>
                    <span className={`text-sm ${
                      index <= currentStep ? 'text-amber-400' : 'text-gray-500'
                    }`}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {results && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center space-x-3 mb-4">
                  <Trophy className="w-8 h-8 text-amber-400" />
                  <h2 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                    RÉSULTATS DE LA SIMULATION
                  </h2>
                </div>
                <div className="text-5xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-2">
                  {results.nirdScore}/100
                </div>
                <p className="text-gray-400">SCORE NIRD POTENTIEL</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 rounded-2xl p-6 border border-emerald-500/30">
                  <div className="flex items-center space-x-3 mb-4">
                    <DollarSign className="w-6 h-6 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">ÉCONOMIES ANNUELLES</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Logiciels:</span>
                      <span className="text-emerald-400 font-bold">{results.savings.software.toLocaleString()}€</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Matériel:</span>
                      <span className="text-emerald-400 font-bold">{results.savings.hardware.toLocaleString()}€</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Cloud:</span>
                      <span className="text-emerald-400 font-bold">{results.savings.cloud.toLocaleString()}€</span>
                    </div>
                    <div className="border-t border-gray-700 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="text-white font-bold">Total:</span>
                        <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                          {results.savings.total.toLocaleString()}€
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border border-blue-500/30">
                  <div className="flex items-center space-x-3 mb-4">
                    <Leaf className="w-6 h-6 text-blue-400" />
                    <span className="text-blue-400 font-bold">IMPACT ENVIRONNEMENTAL</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Réduction CO₂:</span>
                      <span className="text-blue-400 font-bold">{results.environmental.co2Reduction.toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Énergie économisée:</span>
                      <span className="text-blue-400 font-bold">{results.environmental.energySaved.toLocaleString()} kWh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Équivalent arbres:</span>
                      <span className="text-blue-400 font-bold">{results.environmental.treesEquivalent} arbres</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border border-purple-500/30">
                <h3 className="text-xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                  RECOMMANDATIONS STRATÉGIQUES
                </h3>
                <ul className="space-y-3">
                  {results.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-gray-300">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex space-x-4 mt-8">
                <button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-2xl font-bold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/50">
                  <div className="flex items-center justify-center space-x-2">
                    <Shield className="w-5 h-5" />
                    <span>EXPORTER LE RAPPORT</span>
                  </div>
                </button>
                <button 
                  onClick={() => setResults(null)}
                  className="px-8 py-4 bg-gray-800 text-gray-400 rounded-2xl font-bold hover:bg-gray-700 transition-colors"
                >
                  NOUVELLE SIMULATION
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}