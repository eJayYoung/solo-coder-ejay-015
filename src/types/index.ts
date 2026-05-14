export interface RunRecord {
  id: string
  date: string
  distance: number
  duration: number
  pace: number
  cadence: number
  heartRate: number
  elevation: number
  calories: number
  path: Array<{ lat: number; lng: number }>
}

export interface TrainingPlan {
  id: string
  type: 'full_marathon' | 'half_marathon'
  name: string
  duration: number
  startDate: string
  currentWeek: number
  weeklySchedule: WeeklySchedule[]
}

export interface WeeklySchedule {
  week: number
  workouts: Workout[]
}

export interface Workout {
  id: string
  type: 'easy' | 'tempo' | 'interval' | 'long' | 'rest'
  distance: number
  duration?: number
  pace?: string
  description: string
  completed: boolean
}

export interface UserStats {
  weeklyDistance: number
  monthlyDistance: number
  totalDistance: number
  weeklyRuns: number
  monthlyRuns: number
  avgPace: number
  pb5k: number
  pb10k: number
  pbHalfMarathon: number
  pbFullMarathon: number
}

export interface SyncPlatform {
  id: string
  name: string
  icon: string
  connected: boolean
  lastSync?: string
}
