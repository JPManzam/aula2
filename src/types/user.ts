export type UserProfileType = 'student' | 'professional' | 'other' | '';
export type StudyPlanType = 'A' | 'B' | null;
export type TaskCategory = 'podcast' | 'reading' | 'video' | 'practice' | 'network';
export type TaskStatus = 'pending' | 'active' | 'completed' | 'failed';

export interface Task {
    id: string;
    title: string;
    category: TaskCategory;
    startTime: string; // "HH:mm"
    duration: number; // minutos
    remainingTime: number; // segundos restantes
    lastStartedAt: string | null; // ISO string de quando o timer foi ligado
    status: TaskStatus;
}

export interface UserRoutine {
    wakeUp: string;
    workStart: string;
    lunchStart: string;
    workEnd: string;
    sleepTime: string;
}

export interface UserDeadTimes {
    commuteToWork: number; // em minutos
    commuteToHome: number; // em minutos
}

export interface DailyHistory {
    date: string; // "YYYY-MM-DD"
    completedTasks: number;
    totalTasks: number;
    completionRate: number; // 0 a 100
}

export interface UserProfile {
    name: string;
    profileType: UserProfileType;
    routine: UserRoutine;
    deadTimes: UserDeadTimes;
    selectedPlan: StudyPlanType;
    isCalibrated: boolean;
    dailyTasks: Task[];
    history: DailyHistory[];
}
