import { BarChart3, Flame, Trophy, TrendingUp, Footprints, Heart, Play, Calendar, Settings, ArrowRight } from 'lucide-react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import { StatCard } from '@/components/StatCard'
import { mockUserStats, weeklyTrendData, mockRunRecords } from '@/data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${month}月${day}日 ${weekDays[date.getDay()]}`
}

type PageType = 'home' | 'run' | 'training' | 'settings'

interface HomePageProps {
  onNavigate: (page: PageType) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const weeklyChartData = {
    labels: weeklyTrendData.labels,
    datasets: [
      {
        label: '距离 (km)',
        data: weeklyTrendData.distances,
        backgroundColor: 'rgba(6, 182, 212, 0.5)',
        borderColor: 'rgba(6, 182, 212, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  }

  const paceChartData = {
    labels: weeklyTrendData.labels,
    datasets: [
      {
        label: '配速 (秒/公里)',
        data: weeklyTrendData.paces.map(p => p > 0 ? p : null),
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(16, 185, 129, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#9CA3AF',
        },
      },
      y: {
        grid: {
          color: 'rgba(156, 163, 175, 0.2)',
        },
        ticks: {
          color: '#9CA3AF',
        },
      },
    },
  }

  const quickActions = [
    { id: 'run', icon: Play, label: '开始跑步', description: '记录你的运动轨迹', color: 'from-cyan-500 to-blue-500', action: () => onNavigate('run') },
    { id: 'training', icon: Calendar, label: '训练计划', description: '制定全马/半马训练', color: 'from-orange-500 to-red-500', action: () => onNavigate('training') },
    { id: 'settings', icon: Settings, label: '数据同步', description: '连接健康设备', color: 'from-purple-500 to-pink-500', action: () => onNavigate('settings') },
  ]

  return (
    <div>
      <div className="px-4 pt-6 pb-4">
        <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-2xl p-6 text-white mb-6 shadow-xl shadow-blue-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm opacity-80 mb-1">本周已完成</div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">{mockUserStats.weeklyDistance}</span>
                <span className="text-xl">km</span>
              </div>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Flame className="w-7 h-7" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs opacity-70">月跑量</div>
              <div className="font-semibold">{mockUserStats.monthlyDistance} km</div>
            </div>
            <div>
              <div className="text-xs opacity-70">累计跑量</div>
              <div className="font-semibold">{mockUserStats.totalDistance} km</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {quickActions.map(action => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                onClick={action.action}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">{action.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{action.description}</div>
                <ArrowRight className="w-4 h-4 text-gray-400 mt-2 group-hover:translate-x-1 transition-transform" />
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatCard
            title="周跑步次数"
            value={mockUserStats.weeklyRuns}
            unit="次"
            trend="up"
            trendValue="+1"
            icon={<Footprints className="w-5 h-5" />}
            color="cyan"
          />
          <StatCard
            title="月跑步次数"
            value={mockUserStats.monthlyRuns}
            unit="次"
            trend="up"
            trendValue="+3"
            icon={<Footprints className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="平均配速"
            value={formatDuration(mockUserStats.avgPace)}
            unit="/km"
            trend="down"
            trendValue="-8s"
            icon={<TrendingUp className="w-5 h-5" />}
            color="green"
          />
          <StatCard
            title="平均心率"
            value={152}
            unit="bpm"
            icon={<Heart className="w-5 h-5" />}
            color="orange"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-cyan-500" />
            <span className="font-semibold text-gray-900 dark:text-white">本周跑量趋势</span>
          </div>
          <div className="h-32">
            <Bar data={weeklyChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="font-semibold text-gray-900 dark:text-white">配速趋势</span>
          </div>
          <div className="h-32">
            <Line data={paceChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-gray-900 dark:text-white">个人最佳</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-xl p-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">5K</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{formatDuration(mockUserStats.pb5k)}</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl p-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">10K</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{formatDuration(mockUserStats.pb10k)}</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl p-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">半马</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{formatDuration(mockUserStats.pbHalfMarathon)}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">全马</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{formatDuration(mockUserStats.pbFullMarathon)}</div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <span className="text-gray-900 dark:text-white font-semibold">最近记录</span>
        </div>
        <div className="space-y-3">
          {mockRunRecords.slice(0, 3).map(record => (
            <div
              key={record.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">{formatDate(record.date)}</span>
                <span className="text-sm font-medium text-cyan-500">{record.distance} km</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-600 dark:text-gray-300">{formatDuration(record.duration)}</span>
                <span className="text-gray-600 dark:text-gray-300">{Math.round(record.pace / 60)}'{(record.pace % 60).toString().padStart(2, '0')}"</span>
                <span className="text-gray-600 dark:text-gray-300">{record.calories} 卡</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
