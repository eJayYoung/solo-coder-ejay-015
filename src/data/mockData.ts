import type { RunRecord, TrainingPlan, UserStats, SyncPlatform } from '@/types'

export const mockRunRecords: RunRecord[] = [
  {
    id: '1',
    date: '2026-05-14',
    distance: 10.5,
    duration: 45 * 60 + 30,
    pace: 268,
    cadence: 172,
    heartRate: 158,
    elevation: 85,
    calories: 680,
    path: [
      { lat: 31.2304, lng: 121.4737 },
      { lat: 31.2306, lng: 121.4742 },
      { lat: 31.2310, lng: 121.4748 },
      { lat: 31.2315, lng: 121.4755 },
    ],
  },
  {
    id: '2',
    date: '2026-05-12',
    distance: 5.0,
    duration: 22 * 60 + 15,
    pace: 267,
    cadence: 168,
    heartRate: 145,
    elevation: 45,
    calories: 320,
    path: [
      { lat: 31.2304, lng: 121.4737 },
      { lat: 31.2308, lng: 121.4740 },
      { lat: 31.2312, lng: 121.4745 },
    ],
  },
  {
    id: '3',
    date: '2026-05-10',
    distance: 15.0,
    duration: 68 * 60 + 45,
    pace: 275,
    cadence: 170,
    heartRate: 162,
    elevation: 120,
    calories: 980,
    path: [
      { lat: 31.2304, lng: 121.4737 },
      { lat: 31.2309, lng: 121.4743 },
      { lat: 31.2315, lng: 121.4750 },
      { lat: 31.2320, lng: 121.4758 },
      { lat: 31.2325, lng: 121.4765 },
    ],
  },
  {
    id: '4',
    date: '2026-05-08',
    distance: 8.0,
    duration: 36 * 60 + 20,
    pace: 272,
    cadence: 165,
    heartRate: 150,
    elevation: 65,
    calories: 520,
    path: [
      { lat: 31.2304, lng: 121.4737 },
      { lat: 31.2307, lng: 121.4741 },
      { lat: 31.2311, lng: 121.4746 },
    ],
  },
  {
    id: '5',
    date: '2026-05-05',
    distance: 21.1,
    duration: 135 * 60 + 30,
    pace: 390,
    cadence: 160,
    heartRate: 155,
    elevation: 180,
    calories: 1400,
    path: [
      { lat: 31.2304, lng: 121.4737 },
      { lat: 31.2310, lng: 121.4745 },
      { lat: 31.2320, lng: 121.4755 },
      { lat: 31.2335, lng: 121.4770 },
      { lat: 31.2350, lng: 121.4785 },
      { lat: 31.2365, lng: 121.4800 },
    ],
  },
]

export const mockTrainingPlan: TrainingPlan = {
  id: '1',
  type: 'full_marathon',
  name: '全马备战计划',
  duration: 16,
  startDate: '2026-03-01',
  currentWeek: 10,
  weeklySchedule: [
    {
      week: 10,
      workouts: [
        { id: 'w1', type: 'easy', distance: 8, duration: 40, pace: '5:00', description: '轻松跑，保持舒适配速', completed: true },
        { id: 'w2', type: 'tempo', distance: 10, pace: '4:30', description: '节奏跑，提升乳酸阈值', completed: true },
        { id: 'w3', type: 'rest', distance: 0, description: '休息日，充分恢复', completed: true },
        { id: 'w4', type: 'interval', distance: 12, pace: '4:00', description: '间歇训练：8x400m', completed: false },
        { id: 'w5', type: 'easy', distance: 6, duration: 30, pace: '5:00', description: '轻松恢复跑', completed: false },
        { id: 'w6', type: 'long', distance: 22, duration: 180, pace: '5:10', description: '长距离跑，增强耐力', completed: false },
        { id: 'w7', type: 'rest', distance: 0, description: '休息日', completed: false },
      ],
    },
    {
      week: 11,
      workouts: [
        { id: 'w8', type: 'easy', distance: 6, duration: 30, pace: '5:00', description: '轻松跑', completed: false },
        { id: 'w9', type: 'tempo', distance: 8, pace: '4:35', description: '节奏跑', completed: false },
        { id: 'w10', type: 'rest', distance: 0, description: '休息日', completed: false },
        { id: 'w11', type: 'interval', distance: 10, pace: '3:55', description: '间歇训练：10x200m', completed: false },
        { id: 'w12', type: 'easy', distance: 5, duration: 25, pace: '5:00', description: '轻松跑', completed: false },
        { id: 'w13', type: 'long', distance: 24, duration: 195, pace: '5:10', description: '长距离跑', completed: false },
        { id: 'w14', type: 'rest', distance: 0, description: '休息日', completed: false },
      ],
    },
  ],
}

export const mockUserStats: UserStats = {
  weeklyDistance: 38.5,
  monthlyDistance: 156.5,
  totalDistance: 2840,
  weeklyRuns: 4,
  monthlyRuns: 16,
  avgPace: 270,
  pb5k: 19 * 60 + 30,
  pb10k: 42 * 60 + 15,
  pbHalfMarathon: 2 * 60 * 60 + 15 * 60 + 30,
  pbFullMarathon: 4 * 60 * 60 + 45 * 60 + 0,
}

export const mockSyncPlatforms: SyncPlatform[] = [
  { id: '1', name: 'Apple Health', icon: 'apple', connected: true, lastSync: '2026-05-14 08:30' },
  { id: '2', name: 'Garmin Connect', icon: 'garmin', connected: true, lastSync: '2026-05-13 18:45' },
  { id: '3', name: 'COROS', icon: 'coros', connected: false },
]

export const weeklyTrendData = {
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  distances: [5.0, 0, 8.0, 0, 10.5, 15.0, 0],
  paces: [267, 0, 272, 0, 268, 275, 0],
}

export const monthlyTrendData = {
  labels: ['第1周', '第2周', '第3周', '第4周'],
  distances: [42, 38, 45, 31.5],
}
