import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { Layout, Calendar, Award, Settings, LogOut, CheckCircle2 } from 'lucide-react';

export const Sidebar: React.FC = () => {
    const { profile, reset } = useUserStore();

    const completedCount = profile.dailyTasks.filter(t => t.status === 'completed').length;
    const progress = profile.dailyTasks.length > 0
        ? Math.round((completedCount / profile.dailyTasks.length) * 100)
        : 0;

    return (
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full sticky top-0">
            <div className="p-6 border-b border-slate-50 flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg">
                    <CheckCircle2 className="text-white" size={20} />
                </div>
                <span className="font-black text-slate-800 tracking-tight text-xl">HabitFlow</span>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold transition-all">
                    <Layout size={20} />
                    <span>Dashboard</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-xl font-semibold transition-all">
                    <Calendar size={20} />
                    <span>Histórico</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-xl font-semibold transition-all">
                    <Award size={20} />
                    <span>Conquistas</span>
                </button>
            </nav>

            <div className="p-4 border-t border-slate-50 bg-slate-50/50">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Progresso do Dia</p>
                    <div className="flex items-end justify-between mt-1">
                        <span className="text-2xl font-black text-slate-800">{progress}%</span>
                        <span className="text-xs text-slate-400">{completedCount}/{profile.dailyTasks.length} concluídas</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                        <div
                            className="h-full bg-emerald-500 transition-all duration-1000"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-xl font-semibold transition-all">
                    <Settings size={20} />
                    <span>Configurações</span>
                </button>
                <button
                    onClick={reset}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-50 rounded-xl font-semibold transition-all"
                >
                    <LogOut size={20} />
                    <span>Sair (Reset)</span>
                </button>
            </div>
        </aside>
    );
};
