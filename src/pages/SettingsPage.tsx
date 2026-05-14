import { useState } from 'react'
import { Cloud, Smartphone, Watch, RefreshCw, Share2, User, Bell, Shield, HelpCircle, ChevronRight, ChevronLeft, Download, Upload } from 'lucide-react'
import { mockSyncPlatforms } from '@/data/mockData'

const platformIcons = {
  apple: Smartphone,
  garmin: Watch,
  coros: Watch,
}

export function SettingsPage() {
  const [platforms, setPlatforms] = useState(mockSyncPlatforms)
  const [showShareModal, setShowShareModal] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)

  const handleTogglePlatform = (platformId: string) => {
    setPlatforms(prev =>
      prev.map(p =>
        p.id === platformId
          ? { ...p, connected: !p.connected, lastSync: !p.connected ? new Date().toLocaleString('zh-CN') : undefined }
          : p
      )
    )
  }

  const handleSyncAll = () => {
    setIsSyncing(true)
    setTimeout(() => {
      setIsSyncing(false)
      alert('数据同步完成！')
    }, 2000)
  }

  const menuItems = [
    { icon: User, label: '个人资料', description: '编辑个人信息和目标', action: () => {} },
    { icon: Bell, label: '通知设置', description: '管理提醒和推送通知', action: () => {} },
    { icon: Shield, label: '隐私与安全', description: '管理数据隐私和权限', action: () => {} },
    { icon: HelpCircle, label: '帮助与反馈', description: '获取帮助和提交反馈', action: () => {} },
  ]

  const quickActions = [
    { icon: Download, label: '导出数据', description: '将所有数据导出为文件' },
    { icon: Upload, label: '导入数据', description: '从文件导入历史数据' },
  ]

  return (
    <div>
      <div className="px-4 py-6">
        <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-2xl p-6 text-white mb-6 shadow-xl shadow-blue-500/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">跑者</h2>
              <p className="text-sm opacity-80">累计跑量 2,840 km</p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setShowShareModal(true)}
              className="flex-1 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
            >
              <Share2 className="w-5 h-5" />
              分享成就
            </button>
            <button
              onClick={handleSyncAll}
              disabled={isSyncing}
              className="flex-1 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/30 transition-colors disabled:opacity-50"
            >
              {isSyncing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  同步中...
                </>
              ) : (
                <>
                  <RefreshCw className="w-5 h-5" />
                  同步数据
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 mb-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="w-5 h-5 text-cyan-500" />
            <span className="font-semibold text-gray-900 dark:text-white">数据同步</span>
          </div>
          <div className="space-y-3">
            {platforms.map(platform => {
              const Icon = platformIcons[platform.icon as keyof typeof platformIcons]
              return (
                <div
                  key={platform.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      platform.connected 
                        ? 'bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/30 dark:to-blue-900/30' 
                        : 'bg-gray-200 dark:bg-gray-600'
                    }`}>
                      <Icon className={`w-6 h-6 ${platform.connected ? 'text-cyan-500' : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{platform.name}</div>
                      {platform.lastSync && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          上次同步: {platform.lastSync}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleTogglePlatform(platform.id)}
                    className={`relative w-14 h-8 rounded-full transition-all ${
                      platform.connected 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30' 
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <div className="absolute top-1 w-6 h-6 rounded-full bg-white shadow transition-transform duration-300"
                      style={{ transform: platform.connected ? 'translateX(24px)' : 'translateX(2px)' }}
                    />
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <button
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">{action.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{action.description}</div>
              </button>
            )
          })}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  index === 0 ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-500' :
                  index === 1 ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-500' :
                  index === 2 ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-500' :
                  'bg-green-100 dark:bg-green-900/30 text-green-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900 dark:text-white">{item.label}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            )
          })}
        </div>
      </div>

      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">生成分享海报</h3>
                  <p className="text-sm opacity-80">选择要分享的跑步记录</p>
                </div>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-5">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
                    <Share2 className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">今日跑步</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">5月14日 10.5 km</div>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white dark:bg-gray-600 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-cyan-500">45'30"</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">用时</div>
                  </div>
                  <div className="bg-white dark:bg-gray-600 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-green-500">4'18"</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">配速</div>
                  </div>
                  <div className="bg-white dark:bg-gray-600 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-red-500">158</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">心率</div>
                  </div>
                  <div className="bg-white dark:bg-gray-600 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-orange-500">680</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">卡路里</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowShareModal(false)
                  alert('海报生成成功！已保存到相册')
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:opacity-90 transition-opacity"
              >
                生成并分享海报
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
