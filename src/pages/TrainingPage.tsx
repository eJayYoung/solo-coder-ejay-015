import { useState } from 'react'
import { Calendar, Check, Clock, ChevronRight, Plus, Target, X } from 'lucide-react'
import { mockTrainingPlan } from '@/data/mockData'

const workoutTypeConfig = {
  easy: { label: '轻松跑', color: 'bg-green-100 text-green-600 dark:bg-green-900/30' },
  tempo: { label: '节奏跑', color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30' },
  interval: { label: '间歇跑', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30' },
  long: { label: '长距离', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' },
  rest: { label: '休息', color: 'bg-gray-100 text-gray-600 dark:bg-gray-700/50' },
}

export function TrainingPage() {
  const [plan, setPlan] = useState(mockTrainingPlan)
  const [selectedWeek, setSelectedWeek] = useState(plan.currentWeek)
  const [showCreateModal, setShowCreateModal] = useState(true)
  const [planType, setPlanType] = useState<'full_marathon' | 'half_marathon'>('full_marathon')

  const currentWeekData = plan.weeklySchedule.find(w => w.week === selectedWeek)

  const handleCompleteWorkout = (workoutId: string) => {
    setPlan(prev => ({
      ...prev,
      weeklySchedule: prev.weeklySchedule.map(week => ({
        ...week,
        workouts: week.workouts.map(workout =>
          workout.id === workoutId ? { ...workout, completed: !workout.completed } : workout
        ),
      })),
    }))
  }

  const completedCount = currentWeekData?.workouts.filter(w => w.completed).length || 0
  const totalCount = currentWeekData?.workouts.length || 0

  const handleCreatePlan = () => {
    setShowCreateModal(false)
    alert(`${planType === 'full_marathon' ? '全马' : '半马'}训练计划已创建！`)
  }

  return (
    <div>
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              第 {selectedWeek} / {plan.duration} 周
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-2xl p-5 text-white mb-6 shadow-xl shadow-blue-500/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-80 mb-1">本周进度</div>
              <div className="text-3xl font-bold">{completedCount} / {totalCount}</div>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Calendar className="w-8 h-8" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs opacity-70 mb-2">
              <span>已完成</span>
              <span>{Math.round((completedCount / totalCount) * 100)}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Array.from({ length: Math.min(4, plan.duration - plan.currentWeek + 1) }, (_, i) => {
            const weekNum = plan.currentWeek + i
            const isActive = weekNum === selectedWeek
            const weekData = plan.weeklySchedule.find(w => w.week === weekNum)
            const weekCompleted = weekData?.workouts.filter(w => w.completed).length || 0
            const weekTotal = weekData?.workouts.length || 0

            return (
              <button
                key={weekNum}
                onClick={() => setSelectedWeek(weekNum)}
                className={`flex-shrink-0 w-20 rounded-xl p-3 text-center transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className={`text-xs mb-1 ${isActive ? 'opacity-80' : 'text-gray-500 dark:text-gray-400'}`}>第{weekNum}周</div>
                <div className={`font-bold text-lg ${isActive ? '' : 'text-gray-900 dark:text-white'}`}>
                  {weekCompleted}/{weekTotal}
                </div>
              </button>
            )
          })}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
          {currentWeekData?.workouts.map((workout, index) => {
            const config = workoutTypeConfig[workout.type]

            return (
              <div
                key={workout.id}
                className={`flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors ${
                  workout.completed ? 'bg-green-50/50 dark:bg-green-900/10' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-500 dark:text-gray-400">
                  {index + 1}
                </div>

                <button
                  onClick={() => handleCompleteWorkout(workout.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    workout.completed
                      ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {workout.completed && <Check className="w-5 h-5" />}
                </button>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.color}`}>
                      {config.label}
                    </span>
                    {workout.distance > 0 && (
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {workout.distance} km
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{workout.description}</p>
                  {workout.pace && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>目标配速: {workout.pace}/km</span>
                    </div>
                  )}
                </div>

                <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-600" />
              </div>
            )
          })}
        </div>

        <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-500" />
            本周训练统计
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/30 dark:to-blue-900/30 rounded-xl">
              <div className="text-3xl font-bold text-cyan-500">
                {currentWeekData?.workouts.filter(w => w.distance > 0).reduce((sum, w) => sum + w.distance, 0)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">总距离(km)</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl">
              <div className="text-3xl font-bold text-green-500">{completedCount}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">已完成</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-700/50 dark:to-slate-700/50 rounded-xl">
              <div className="text-3xl font-bold text-gray-600">
                {currentWeekData?.workouts.filter(w => w.type === 'rest').length}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">休息日</div>
            </div>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">创建训练计划</h3>
                  <p className="text-sm opacity-80">选择计划类型</p>
                </div>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex gap-3 mb-4">
                <button
                  onClick={() => setPlanType('full_marathon')}
                  className={`flex-1 py-4 rounded-xl text-sm font-medium transition-all ${
                    planType === 'full_marathon'
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  全程马拉松
                </button>
                <button
                  onClick={() => setPlanType('half_marathon')}
                  className={`flex-1 py-4 rounded-xl text-sm font-medium transition-all ${
                    planType === 'half_marathon'
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  半程马拉松
                </button>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-6">
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {planType === 'full_marathon' 
                    ? '16周系统训练计划，帮助您完成42.195公里的挑战' 
                    : '12周系统训练计划，帮助您完成21.0975公里的挑战'}
                </div>
              </div>

              <button
                onClick={handleCreatePlan}
                className="w-full py-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:opacity-90 transition-opacity"
              >
                创建计划
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
