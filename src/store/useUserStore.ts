import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserProfileType, UserRoutine, UserDeadTimes, StudyPlanType, Task, TaskStatus } from '../types/user';

interface UserState {
    profile: UserProfile;
    // Ações para atualizar o estado
    setName: (name: string) => void;
    setProfileType: (type: UserProfileType) => void;
    setRoutine: (routine: Partial<UserRoutine>) => void;
    setDeadTimes: (deadTimes: Partial<UserDeadTimes>) => void;
    setPlan: (plan: StudyPlanType) => void;
    setTasks: (tasks: Task[]) => void;
    updateTaskStatus: (taskId: string, status: TaskStatus) => void;
    updateTaskTimer: (taskId: string, remainingTime: number, lastStartedAt: string | null) => void;
    completeCalibration: () => void;
    reset: () => void;
}

const initialProfile: UserProfile = {
    name: '',
    profileType: '',
    routine: {
        wakeUp: '07:00',
        workStart: '09:00',
        lunchStart: '12:00',
        workEnd: '18:00',
        sleepTime: '23:00',
    },
    deadTimes: {
        commuteToWork: 30,
        commuteToHome: 30,
    },
    selectedPlan: null,
    isCalibrated: false,
    dailyTasks: [],
    history: [],
};

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            profile: initialProfile,

            setName: (name) =>
                set((state) => ({ profile: { ...state.profile, name } })),

            setProfileType: (profileType) =>
                set((state) => ({ profile: { ...state.profile, profileType } })),

            setRoutine: (routine) =>
                set((state) => ({
                    profile: {
                        ...state.profile,
                        routine: { ...state.profile.routine, ...routine }
                    }
                })),

            setDeadTimes: (deadTimes) =>
                set((state) => ({
                    profile: {
                        ...state.profile,
                        deadTimes: { ...state.profile.deadTimes, ...deadTimes }
                    }
                })),

            setPlan: (selectedPlan) =>
                set((state) => ({ profile: { ...state.profile, selectedPlan } })),

            setTasks: (dailyTasks) =>
                set((state) => ({ profile: { ...state.profile, dailyTasks } })),

            updateTaskStatus: (taskId, status) =>
                set((state) => ({
                    profile: {
                        ...state.profile,
                        dailyTasks: state.profile.dailyTasks.map(t =>
                            t.id === taskId ? { ...t, status } : t
                        )
                    }
                })),

            updateTaskTimer: (taskId, remainingTime, lastStartedAt) =>
                set((state) => ({
                    profile: {
                        ...state.profile,
                        dailyTasks: state.profile.dailyTasks.map(t =>
                            t.id === taskId ? { ...t, remainingTime, lastStartedAt } : t
                        )
                    }
                })),

            completeCalibration: () =>
                set((state) => ({ profile: { ...state.profile, isCalibrated: true } })),

            reset: () => set({ profile: initialProfile }),
        }),
        {
            name: 'user-storage', // Nome da chave no localStorage/electron-store
        }
    )
);
