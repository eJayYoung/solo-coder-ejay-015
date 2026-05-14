import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, Volume2, VolumeX, MapPin, Timer, Footprints, Heart, Mountain, Flame, ChevronLeft } from 'lucide-react'
import { useApp } from '@/context/AppContext'

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

function formatPace(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.round(seconds % 60)
  return `${mins}'${secs.toString().padStart(2, '0')}"`
}

interface RunPageProps {
  onBack?: () => void
}

export function RunPage({ onBack }: RunPageProps) {
  const { isRunning, setIsRunning } = useApp()
  const [elapsedTime, setElapsedTime] = useState(0)
  const [distance, setDistance] = useState(0)
  const [pace, setPace] = useState(268)
  const [cadence, setCadence] = useState(170)
  const [heartRate, setHeartRate] = useState(155)
  const [elevation, setElevation] = useState(45)
  const [calories, setCalories] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [currentPace, setCurrentPace] = useState('4\'28"')
  const intervalRef = useRef<number | null>(null)
  const lastAnnounceRef = useRef(0)

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = window.setInterval(() => {
        setElapsedTime(prev => prev + 1)
        setDistance(prev => Math.min(prev + 0.00278, 42.195))
        setCalories(prev => Math.round(prev + 1.5))
        setCadence(prev => prev + Math.floor(Math.random() * 3) - 1)
        setHeartRate(prev => Math.max(130, Math.min(180, prev + Math.floor(Math.random() * 5) - 2)))
        setElevation(prev => prev + Math.floor(Math.random() * 3) - 1)
        setPace(prev => Math.max(240, Math.min(330, prev + Math.floor(Math.random() * 5) - 2)))
        setCurrentPace(formatPace(pace))

        const now = Date.now()
        if (voiceEnabled && now - lastAnnounceRef.current > 30000) {
          lastAnnounceRef.current = now
          const mins = Math.floor(elapsedTime / 60)
          const distanceKm = distance.toFixed(1)
          const utterance = new SpeechSynthesisUtterance(`已跑${distanceKm}公里，用时${mins}分钟`)
          utterance.lang = 'zh-CN'
          speechSynthesis.speak(utterance)
        }
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, isPaused, voiceEnabled, pace])

  const handleStart = () => {
    setIsRunning(true)
    setIsPaused(false)
  }

  const handlePause = () => {
    setIsPaused(true)
  }

  const handleResume = () => {
    setIsPaused(false)
  }

  const handleStop = () => {
    setIsRunning(false)
    setIsPaused(false)
    setElapsedTime(0)
    setDistance(0)
    setCalories(0)
    setCadence(170)
    setHeartRate(155)
    setElevation(0)
    setPace(268)
  }

  const dataItems = [
    { icon: <Timer className="w-5 h-5" />, label: '时间', value: formatDuration(elapsedTime), color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { icon: <MapPin className="w-5 h-5" />, label: '距离', value: `${distance.toFixed(2)}`, unit: 'km', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: <Footprints className="w-5 h-5" />, label: '配速', value: currentPace, unit: '/km', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: <Heart className="w-5 h-5" />, label: '心率', value: heartRate, unit: 'bpm', color: 'text-red-500', bg: 'bg-red-50' },
    { icon: <Mountain className="w-5 h-5" />, label: '海拔', value: elevation, unit: 'm', color: 'text-orange-500', bg: 'bg-orange-50' },
    { icon: <Flame className="w-5 h-5" />, label: '卡路里', value: calories, unit: '卡', color: 'text-yellow-500', bg: 'bg-yellow-50' },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative h-80 bg-gradient-to-br from-cyan-600 via-blue-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <button
            onClick={onBack}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="text-sm opacity-80 mb-3">
            {isRunning ? (isPaused ? '已暂停' : '跑步中') : '准备开始'}
          </div>
          
          <div className="text-6xl font-bold mb-4 tracking-tight">
            {formatDuration(elapsedTime)}
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold">{distance.toFixed(2)}</span>
            <span className="text-xl opacity-80">km</span>
          </div>
        </div>

        <div className="absolute bottom-6 left-4 right-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
            <div className="flex justify-around">
              <div className="text-center">
                <div className="text-xs opacity-70 mb-1">步频</div>
                <div className="text-lg font-semibold">{cadence} spm</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-xs opacity-70 mb-1">心率</div>
                <div className="text-lg font-semibold">{heartRate} bpm</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-xs opacity-70 mb-1">配速</div>
                <div className="text-lg font-semibold">{currentPace}/km</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-4 right-4">
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              voiceEnabled 
                ? 'bg-white/20 backdrop-blur-sm' 
                : 'bg-white/5 opacity-50'
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="px-4 -mt-4">
        <div className="bg-gray-800/80 backdrop-blur-lg rounded-2xl p-4 border border-gray-700">
          <div className="grid grid-cols-3 gap-3">
            {dataItems.map((item, index) => (
              <div key={index} className={`${item.bg} dark:bg-gray-700/50 rounded-xl p-3 text-center`}>
                <div className={`${item.color} mb-2 flex justify-center`}>{item.icon}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{item.label}</div>
                <div className="flex items-baseline justify-center gap-0.5">
                  <span className="font-bold text-gray-900 dark:text-white">{item.value}</span>
                  {item.unit && <span className="text-xs text-gray-500 dark:text-gray-400">{item.unit}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 bg-gray-800/80 backdrop-blur-lg rounded-2xl p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">训练建议</span>
          </div>
          <div className="text-sm text-gray-300 bg-gray-700/50 rounded-xl p-4">
            {isRunning ? (
              <p className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                保持当前配速，心率在目标区间内，继续加油！
              </p>
            ) : (
              <p className="flex items-start gap-2">
                <span className="text-gray-500">⚡</span>
                点击开始按钮开始跑步，系统将实时记录您的运动数据，支持语音播报和自动暂停功能。
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 left-0 right-0 px-4">
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={handleStop}
            disabled={!isRunning}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              isRunning
                ? 'bg-red-500 shadow-lg shadow-red-500/30 hover:bg-red-600 active:scale-95'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Square className="w-7 h-7" />
          </button>

          {isRunning ? (
            <button
              onClick={isPaused ? handleResume : handlePause}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 shadow-xl shadow-cyan-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            >
              {isPaused ? <Play className="w-12 h-12 ml-1" /> : <Pause className="w-12 h-12" />}
            </button>
          ) : (
            <button
              onClick={handleStart}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 shadow-xl shadow-cyan-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            >
              <Play className="w-12 h-12 ml-1" />
            </button>
          )}

          <button className="w-16 h-16 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 rounded-full border-2 border-cyan-500 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-cyan-500" />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
