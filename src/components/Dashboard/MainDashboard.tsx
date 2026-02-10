import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { Sidebar } from './Sidebar';
import { TaskCard } from './TaskCard';
import { TitleBar } from '../TitleBar';
import { HistoryCalendar } from './HistoryCalendar';
import { Calendar as CalendarIcon } from 'lucide-react';

export const MainDashboard: React.FC = () => {
    const { profile } = useUserStore();

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <TitleBar />
            <div className="flex flex-1 bg-slate-50 overflow-hidden">
                <Sidebar />

                <main className="flex-1 overflow-y-auto">
                    <header className="p-8 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Evolução do <span className="text-indigo-600">Dia</span></h1>
                            <p className="text-slate-500 font-medium">Foque na tarefa atual. O tempo é seu maior recurso.</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-50 transition-all shadow-sm">
                                <CalendarIcon size={18} />
                                <span>9 Fev, 2026</span>
                            </button>
                        </div>
                    </header>

                    <section className="p-8 pt-0 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                            {/* Timeline (Coluna Maior) */}
                            <div className="lg:col-span-8 relative space-y-4">
                                <div className="absolute left-[34px] top-6 bottom-6 w-0.5 bg-slate-200 border-dashed" />

                                {profile.dailyTasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                    />
                                ))}

                                {profile.dailyTasks.length === 0 && (
                                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                                        <p className="text-slate-400 italic">Algo deu errado ao gerar sua rotina.</p>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar de Estatísticas (Coluna Menor) */}
                            <div className="lg:col-span-4 space-y-6">
                                <HistoryCalendar />

                                <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-3xl shadow-lg text-white">
                                    <h4 className="font-bold text-lg mb-2">Próxima Recalibragem</h4>
                                    <p className="text-indigo-100 text-sm leading-relaxed">
                                        O sistema está aprendendo seu ritmo. Em 12 dias, faremos ajustes na sua carga horária baseados no seu desempenho.
                                    </p>
                                    <div className="w-full h-1.5 bg-white/20 rounded-full mt-4">
                                        <div className="w-1/4 h-full bg-white rounded-full shadow-sm" />
                                    </div>
                                    <p className="text-[10px] font-bold uppercase mt-2 opacity-60">Status: 3 de 15 Dias</p>
                                </div>
                            </div>

                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default MainDashboard;
