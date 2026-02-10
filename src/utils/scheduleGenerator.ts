import { UserProfile, Task } from '../types/user';

export const generateSchedule = (profile: UserProfile): Task[] => {
    const { routine, deadTimes, selectedPlan } = profile;
    const tasks: Task[] = [];

    const addMinutes = (time: string, minutes: number): string => {
        const [h, m] = time.split(':').map(Number);
        const date = new Date();
        date.setHours(h, m, 0);
        date.setMinutes(date.getMinutes() + minutes);
        return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    };

    if (selectedPlan === 'A') {
        // 40h Plan
        if (deadTimes.commuteToWork > 0) {
            tasks.push({
                id: 'p-1',
                title: 'Podcast: Trajeto Ida',
                category: 'podcast',
                startTime: routine.workStart, // Simplificação: assume que começa quando sai pro trabalho
                duration: deadTimes.commuteToWork,
                remainingTime: deadTimes.commuteToWork * 60,
                lastStartedAt: null,
                status: 'pending'
            });
        }

        tasks.push({
            id: 'r-1',
            title: 'Leitura de Artigos',
            category: 'reading',
            startTime: routine.lunchStart,
            duration: 60,
            remainingTime: 60 * 60,
            lastStartedAt: null,
            status: 'pending'
        });

        if (deadTimes.commuteToHome > 0) {
            tasks.push({
                id: 'p-2',
                title: 'Podcast: Trajeto Volta',
                category: 'podcast',
                startTime: routine.workEnd,
                duration: deadTimes.commuteToHome,
                remainingTime: deadTimes.commuteToHome * 60,
                lastStartedAt: null,
                status: 'pending'
            });
        }

        const dinnerTime = addMinutes(routine.workEnd, 30);
        tasks.push({
            id: 'v-1',
            title: 'Vídeos / YouTube',
            category: 'video',
            startTime: dinnerTime,
            duration: 60,
            remainingTime: 60 * 60,
            lastStartedAt: null,
            status: 'pending'
        });

        const practiceTime = addMinutes(dinnerTime, 80);
        tasks.push({
            id: 'pr-1',
            title: 'Prática: Deep Work',
            category: 'practice',
            startTime: practiceTime,
            duration: 100,
            remainingTime: 100 * 60,
            lastStartedAt: null,
            status: 'pending'
        });

        const networkTime = addMinutes(practiceTime, 110);
        tasks.push({
            id: 'n-1',
            title: 'Network / Comunidade',
            category: 'network',
            startTime: networkTime,
            duration: 60,
            remainingTime: 60 * 60,
            lastStartedAt: null,
            status: 'pending'
        });

    } else if (selectedPlan === 'B') {
        // 25h Plan
        if (deadTimes.commuteToHome > 0) {
            tasks.push({
                id: 'p-1',
                title: 'Podcast: Trajeto Volta',
                category: 'podcast',
                startTime: routine.workEnd,
                duration: deadTimes.commuteToHome,
                remainingTime: deadTimes.commuteToHome * 60,
                lastStartedAt: null,
                status: 'pending'
            });
        }

        const practiceTime = addMinutes(routine.workEnd, 60);
        tasks.push({
            id: 'pr-1',
            title: 'Prática: Introdução',
            category: 'practice',
            startTime: practiceTime,
            duration: 45,
            remainingTime: 45 * 60,
            lastStartedAt: null,
            status: 'pending'
        });

        const readingTime = addMinutes(routine.sleepTime, -45);
        tasks.push({
            id: 'r-1',
            title: 'Leitura Leve',
            category: 'reading',
            startTime: readingTime,
            duration: 45,
            remainingTime: 45 * 60,
            lastStartedAt: null,
            status: 'pending'
        });
    }

    return tasks;
};
