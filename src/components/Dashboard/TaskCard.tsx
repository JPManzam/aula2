import React, { useEffect, useState } from 'react';
import { Task, TaskCategory } from '../../types/user';
import { Headphones, BookOpen, Play, CheckCircle2, AlertCircle, Clock, Timer } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';

interface TaskCardProps {
    task: Task;
}

const categoryConfig: Record<TaskCategory, { color: string; icon: React.ReactNode; label: string }> = {
    podcast: { color: 'bg-blue-100 text-blue-600', icon: <Headphones size={20} />, label: 'Podcast' },
    reading: { color: 'bg-amber-100 text-amber-600', icon: <BookOpen size={20} />, label: 'Leitura' },
    video: { color: 'bg-red-100 text-red-600', icon: <Play size={20} />, label: 'Vídeo' },
    practice: { color: 'bg-emerald-100 text-emerald-600', icon: <CheckCircle2 size={20} />, label: 'Prática' },
    network: { color: 'bg-indigo-100 text-indigo-600', icon: <AlertCircle size={20} />, label: 'Network' },
};

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
    const { updateTaskStatus, updateTaskTimer } = useUserStore();
    const [timeLeft, setTimeLeft] = useState(task.remainingTime);
    const config = categoryConfig[task.category];

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (task.status === 'active' && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    const newTime = prev - 1;
                    // Sincroniza com o store a cada 10 segundos ou quando acaba
                    if (newTime % 10 === 0 || newTime === 0) {
                        updateTaskTimer(task.id, newTime, task.lastStartedAt);
                    }

                    if (newTime === 0) {
                        new Notification('Task Concluída!', {
                            body: `O tempo de "${task.title}" acabou. Você já pode marcar como concluída.`,
                            silent: false,
                        });
                    }

                    return newTime;
                });
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [task.status, task.id, task.lastStartedAt, updateTaskTimer, task.title, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStart = () => {
        updateTaskStatus(task.id, 'active');
        updateTaskTimer(task.id, timeLeft, new Date().toISOString());
    };

    const handleFinish = () => {
        updateTaskStatus(task.id, 'completed');
    };

    return (
        <div className={`relative flex items-center gap-6 p-4 bg-white border rounded-3xl transition-all ${task.status === 'completed' ? 'border-emerald-200 opacity-60' : 'border-slate-100 shadow-sm hover:shadow-md'
            }`}>
            {/* Horário e Duração */}
            <div className="w-16 text-right flex flex-col items-end">
                <span className="text-lg font-black text-slate-800 leading-none">{task.startTime}</span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase mt-1">
                    <Clock size={10} />
                    {task.duration}m
                </div>
            </div>

            {/* Ícone da Categoria */}
            <div className={`p-4 rounded-2xl ${config.color} shadow-inner`}>
                {config.icon}
            </div>

            {/* Conteúdo */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{config.label}</span>
                    {task.status === 'active' && (
                        <span className="flex items-center gap-1 text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                            <Timer size={10} /> EM FOCO
                        </span>
                    )}
                </div>
                <h3 className="font-bold text-slate-700 text-lg leading-tight truncate">{task.title}</h3>

                {/* Barra de Progresso do Timer (apenas se ativo) */}
                {task.status === 'active' && (
                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
                        <div
                            className="h-full bg-indigo-500 transition-all duration-1000"
                            style={{ width: `${(timeLeft / (task.duration * 60)) * 100}%` }}
                        />
                    </div>
                )}
            </div>

            {/* Ação e Contador */}
            <div className="flex flex-col items-end gap-2 pr-2">
                {task.status === 'pending' && (
                    <button
                        onClick={handleStart}
                        className="bg-slate-900 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-sm active:scale-95"
                    >
                        Iniciar
                    </button>
                )}

                {task.status === 'active' && (
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-black text-indigo-600 tabular-nums">
                            {formatTime(timeLeft)}
                        </span>
                        <button
                            disabled={timeLeft > 0}
                            onClick={handleFinish}
                            className={`px-6 py-2 rounded-2xl font-bold text-sm transition-all ${timeLeft === 0
                                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 cursor-pointer active:scale-95'
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                }`}
                        >
                            Concluir
                        </button>
                    </div>
                )}

                {task.status === 'completed' && (
                    <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full">
                        <CheckCircle2 size={24} />
                    </div>
                )}
            </div>
        </div>
    );
};
