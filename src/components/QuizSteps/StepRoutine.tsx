import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { Sun, Briefcase, Utensils, DoorOpen, Moon, Clock } from 'lucide-react';

interface StepProps {
    onNext: () => void;
}

export const StepRoutine: React.FC<StepProps> = ({ onNext }) => {
    const { profile, setRoutine } = useUserStore();

    const timelineItems = [
        { id: 'wakeUp', label: 'Acordar', icon: <Sun className="text-amber-500" /> },
        { id: 'workStart', label: 'Início do Trabalho', icon: <Briefcase className="text-blue-500" /> },
        { id: 'lunchStart', label: 'Almoço', icon: <Utensils className="text-emerald-500" /> },
        { id: 'workEnd', label: 'Fim do Trabalho', icon: <DoorOpen className="text-indigo-500" /> },
        { id: 'sleepTime', label: 'Dormir', icon: <Moon className="text-purple-500" /> },
    ];

    return (
        <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-right-4 duration-500 w-full max-w-lg mx-auto">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Sua Rotina Diária</h2>
                <p className="text-slate-500">Defina os marcos do seu dia para encontrarmos as brechas de estudo.</p>
            </div>

            <div className="relative w-full pl-8 py-4">
                {/* Linha Vertical da Timeline */}
                <div className="absolute left-[2.25rem] top-0 bottom-0 w-0.5 bg-slate-200 border-dashed border-l-2" />

                <div className="space-y-8 relative">
                    {timelineItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-6 group">
                            {/* Ícone e Ponto da Timeline */}
                            <div className="relative z-10">
                                <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm group-hover:border-indigo-500 transition-colors">
                                    {item.icon}
                                </div>
                            </div>

                            {/* Card de Input */}
                            <div className="flex-1 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                        {item.label}
                                    </span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Clock size={16} className="text-slate-400" />
                                        <input
                                            type="time"
                                            value={profile.routine[item.id as keyof typeof profile.routine]}
                                            onChange={(e) => setRoutine({ [item.id]: e.target.value })}
                                            className="text-xl font-bold text-slate-700 bg-transparent outline-none cursor-pointer focus:text-indigo-600 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button
                onClick={onNext}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95 mt-4"
            >
                Tudo Certo, Continuar
            </button>
        </div>
    );
};
